import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// Beheerbare productcategorieën. Product.category blijft een gewone string-kolom
// (geen foreign key) — bij hernoemen/verwijderen wordt die string expliciet
// gesynchroniseerd vanuit CategoriesService, zodat er geen aparte databasemigratie
// nodig is op de bestaande products-tabel.
@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  name: string;
}
