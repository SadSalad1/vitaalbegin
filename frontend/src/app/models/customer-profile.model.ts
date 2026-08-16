// Laatst gekende adresgegevens van de ingelogde klant (backend vult dit automatisch aan
// bij elke bestelling, zodat het checkout-formulier vooraf ingevuld kan worden).
export interface CustomerProfile {
  phone?: string;
  street?: string;
  postalCode?: string;
  city?: string;
}
