import { ConflictException, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto, UpdateCategoryDto } from './category.dto';
import { Product } from '../products/product.entity';

// De categorieën die er al waren toen "category" op Product nog een hardcoded lijst was
// aan de frontend-kant. Bij de allereerste opstart (categories-tabel nog leeg) zetten we ze
// hier over naar echte, beheerbare Category-rijen — en corrigeren we meteen de bestaande
// producten die nog de oude "technische" waarde (bv. "mama-verzorging") gebruiken naar de
// leesbare naam (bv. "Mama verzorging"), zodat alles daarna consistent oogt.
const DEFAULT_CATEGORIES: { oldValue: string; name: string }[] = [
  { oldValue: 'mama-verzorging', name: 'Mama verzorging' },
  { oldValue: 'borstvoeding-hulpmiddelen', name: 'Borstvoeding hulpmiddelen' },
  { oldValue: 'borstvoeding-kolven', name: 'Borstvoeding kolven' },
  { oldValue: 'voeding-flesjes', name: 'Voeding & flesjes' },
];

@Injectable()
export class CategoriesService implements OnModuleInit {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  // Wordt één keer uitgevoerd bij het opstarten van de backend. Zodra er minstens één
  // categorie in de databank staat, doet dit niets meer (dus veilig bij elke herstart).
  async onModuleInit(): Promise<void> {
    const existingCount = await this.categoryRepository.count();
    if (existingCount > 0) return;

    for (const { oldValue, name } of DEFAULT_CATEGORIES) {
      await this.categoryRepository.save(this.categoryRepository.create({ name }));
      await this.productRepository.update({ category: oldValue }, { category: name });
    }
  }

  findAll(): Promise<Category[]> {
    return this.categoryRepository.find({ order: { name: 'ASC' } });
  }

  async create(dto: CreateCategoryDto): Promise<Category> {
    const name = dto.name.trim();
    await this.assertNameFree(name);
    const category = this.categoryRepository.create({ name });
    return this.categoryRepository.save(category);
  }

  async update(id: number, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    const newName = dto.name.trim();

    if (newName !== category.name) {
      await this.assertNameFree(newName);
      const oldName = category.name;
      category.name = newName;
      const saved = await this.categoryRepository.save(category);
      // Producten die deze categorie al gebruikten meteen mee hernoemen, anders zou
      // de tabel/webshop ineens producten tonen met een categorienaam die nergens
      // meer beheerd wordt.
      await this.productRepository.update({ category: oldName }, { category: newName });
      return saved;
    }

    return category;
  }

  async remove(id: number): Promise<void> {
    const category = await this.findOne(id);
    const productsUsingIt = await this.productRepository.count({ where: { category: category.name } });
    if (productsUsingIt > 0) {
      throw new ConflictException(
        `Categorie "${category.name}" is nog in gebruik door ${productsUsingIt} product${productsUsingIt === 1 ? '' : 'en'} en kan niet verwijderd worden.`,
      );
    }
    await this.categoryRepository.delete(id);
  }

  private async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Categorie met ID ${id} niet gevonden`);
    }
    return category;
  }

  private async assertNameFree(name: string): Promise<void> {
    const existing = await this.categoryRepository.findOne({ where: { name } });
    if (existing) {
      throw new ConflictException(`Categorie "${name}" bestaat al.`);
    }
  }
}
