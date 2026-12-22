const DATE = '2026-01-15T12:00:00Z';

export const PRODUCER_ID = 'producer-1';
export const LOCATION_ID = 'location-1';

export const categories = [
  { lineOfBusinessId: 'lob-1', lineOfBusinessName: 'Landscaping', urlLob: 'landscaping', shortDescription: 'Landscape design', description: 'Landscape design and installation', iconName: 'Leaf' },
  { lineOfBusinessId: 'lob-2', lineOfBusinessName: 'Nurseries', urlLob: 'nurseries', shortDescription: 'Plants and trees', description: 'Plants, trees and shrubs', iconName: 'Sprout' },
];

export const classifiedCategories = [
  { categoryId: 'cat-1', active: true, name: 'Equipment', urlName: 'equipment', shortDescription: 'Mowers and tools', description: 'Used mowers and tools' },
  { categoryId: 'cat-2', active: true, name: 'Plants', urlName: 'plants', shortDescription: 'Plants for sale', description: 'Plants for sale' },
];

const adPackage = (id: string, name: string, price: number, defaultPackage: boolean) => ({
  adTypeId: id, createDate: DATE, active: true, defaultPackage, adTypeName: name,
  monthlyPrice: price, threeMonthPrice: price * 3,
  features: { features: ['Listed for 30 days'], maxImages: 4, protectContact: false },
});
export const adPackages = [adPackage('ad-1', 'Basic', 10, false), adPackage('ad-2', 'Enhanced', 20, true)];

const subscription = (id: string, name: string, monthly: number, sortOrder: number) => ({
  subscriptionId: id, version: 0, createDate: DATE, lastUpdateDate: DATE, displayName: name, endDate: '2099-01-01',
  lineOfBusinessId: null, monthlyAutopayAmount: monthly, quarterlyAutopayAmount: monthly * 3, annualBillAmount: monthly * 10,
  shortDescription: `${name} plan`, htmlDescription: `<p>${name} plan</p>`, startDate: '2020-01-01',
  subscriptionType: 'TOP_LEVEL', comingSoon: false, sortOrder,
  features: ['products', 'services', 'gallery'].map((feature, i) => ({
    feature, sortOrder: i, display: true, featureName: `Feature ${feature}`, configMap: null,
  })),
});
export const subscriptions = [subscription('sub-1', 'Basic Listing', 10, 1), subscription('sub-2', 'Featured Listing', 25, 2)];

export const classified = {
  classifiedId: 'classified-1', createDate: DATE, lastUpdateDate: DATE, activeDate: '2026-01-15', lastActiveDate: '2099-02-15',
  renewalCount: 0, categoryId: 'cat-1', categoryName: 'Equipment', adTypeId: 'ad-2', price: 1250, perUnitType: 'Each',
  title: 'Used Riding Mower', description: 'Runs great, new blades.', city: 'Atlanta', state: 'GA', postalCode: '30312',
  emailAddress: 'seller@example.com', phoneNumber: '404-555-0100', obscureContactInfo: false,
  imageName: null, url: null, longitude: -84.39, latitude: 33.73,
};

export const customer = {
  firstName: 'Pat', lastName: 'Seller', emailAddress: 'seller@example.com', phoneNumber: '404-555-0100',
  address: '1 Main St', city: 'Atlanta', state: 'GA', postalCode: '30312',
};

const hours = [{ locationHoursId: 'hours-1', createDate: DATE, lastUpdateDate: DATE, producerId: PRODUCER_ID, producerLocationId: LOCATION_ID, dayOfWeek: 'MONDAY', openTime: '8:00 AM', closeTime: '6:00 PM', closed: false }];

const address = {
  addressLine1: '1 Garden Way', addressLine2: '', addressLine3: '', city: 'Atlanta', state: 'GA', postalCode: '30312',
  latitude: '33.73', longitude: '-84.39',
};

export const location = {
  locationId: LOCATION_ID, producerId: PRODUCER_ID, createDate: DATE, lastUpdateDate: DATE, locationName: 'Main Office',
  locationType: 'HOME_OFFICE_PRIMARY', locationDisplayType: 'FULL_ADDRESS', active: true, ...address,
  websiteUrl: 'https://example.com', locationHours: hours,
};

export const contact = {
  contactId: 'contact-1', createDate: DATE, lastUpdateDate: DATE, producerId: PRODUCER_ID, producerLocationId: LOCATION_ID,
  producerContactType: 'ADMIN', displayContactType: 'FULL_NAME_PHONE_EMAIL', firstName: 'Robin', lastName: 'Green',
  title: 'Owner', phoneNumber: '404-555-0101', cellPhoneNumber: '404-555-0102', emailConfirmed: true, emailAddress: 'robin@example.com',
};

export const profile = {
  ...location, subscriptionIds: ['sub-2'], businessName: 'Evergreen Landscapes', hasImagesUploaded: false,
  phone: '404-555-0101', cellPhone: '404-555-0102', emailAddress: 'robin@example.com',
  businessNarrative: 'Family-owned landscapers.', iconLink: '',
};

const accountSubscription = {
  subscriptionId: 'sub-2', producerSubscriptionId: 'ps-1', displayName: 'Featured Listing', shortDescription: 'Featured Listing plan',
  subscriptionAmount: 25, invoiceCycleType: 'MONTHLY', subscriptionType: 'TOP_LEVEL', startDate: '2026-01-01', endDate: '2099-01-01',
};

export const account = {
  producer: {
    producerId: PRODUCER_ID, createDate: DATE, lastUpdateDate: DATE, businessName: 'Evergreen Landscapes', lineOfBusinessId: 'lob-1',
    subscriptionType: 'LIVE_ACTIVE', websiteUrl: 'https://example.com', keywords: 'lawn, trees', narrative: 'Family-owned landscapers.',
    subscriptions: [accountSubscription], iconLink: '',
  },
  primaryLocation: location,
  contacts: [contact],
};

export const product = {
  productId: 'product-1', createDate: DATE, lastUpdateDate: DATE, producerId: PRODUCER_ID, producerLocationId: LOCATION_ID,
  productType: 'BOTANICAL', botanicalGroup: 'Trees', name: 'Red Maple', price: 89.5, availableQuantity: 12, containerSize: '5 gal',
  description: 'Healthy red maple', discontinued: false, discontinueDate: '', lastOrderDate: '', attributes: {},
};

export const service = {
  producerServiceId: 'service-1', createDate: DATE, lastUpdateDate: DATE, producerId: PRODUCER_ID, producerLocationId: LOCATION_ID,
  minServicePrice: 50, maxServicePrice: 150, priceUnitsType: 'PER_VISIT', shortDescription: 'Lawn mowing',
  description: 'Weekly mowing', serviceTerms: 'Net 30',
};

export const authorizedUser = {
  credentialsId: 'cred-1', createDate: DATE, lastUpdateDate: DATE, userName: 'robin.green', firstName: 'Robin', lastName: 'Green',
  producerId: PRODUCER_ID, producerContactId: 'contact-1', lastChangeDate: DATE, adminUser: true, enabled: true,
  externalAuthorizationServiceRef: 'ext-1', emailAddress: 'robin@example.com',
};

export const invoice = {
  invoiceId: 'invoice-1', paymentTransactionId: 'tx-1', externalRef: PRODUCER_ID, invoiceType: 'SUBSCRIPTION', createDate: DATE,
  paidDate: DATE, description: 'Featured Listing', invoiceTotal: 25, paymentReceiptNumber: 'R-1', invoiceNumber: 'INV-1001', lineItems: [],
};

export const paymentMethod = {
  producerId: PRODUCER_ID, payorAddress1: '1 Garden Way', payorAddress2: '', payorCity: 'Atlanta', payorState: 'GA', payorPostalCode: '30312',
  phoneNumber: '404-555-0101', emailAddress: 'robin@example.com',
  cardDetails: { cardBrand: 'VISA', last4: '1111', expMonth: 12, expYear: 2099, cardholderName: 'Robin Green' },
};

export const searchResults = {
  pageableResults: [{
    externId: LOCATION_ID, producerId: PRODUCER_ID, locationId: LOCATION_ID, categoryRef: 'lob-1', categoryName: 'Landscaping',
    recordType: 'GREEN_PRO', active: true, lastActiveDate: null, keywords: 'lawn', title: 'Evergreen Landscapes',
    businessName: 'Evergreen Landscapes', businessUrl: 'https://example.com', businessIconUrl: null, imageUrl: null,
    addressLine1: '1 Garden Way', addressLine2: null, city: 'Atlanta', state: 'GA', postalCode: '30312', emailAddress: null,
    phoneNumber: '404-555-0101', minPrice: null, maxPrice: null, priceUnitsType: null, longitude: -84.39, latitude: 33.73,
    distance: 2.5, description: 'Family-owned landscapers.',
  }],
  totalCount: 1, currentPage: 0, totalPages: 1,
};
