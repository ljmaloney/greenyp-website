# Unused files

Analysis date: 2026-12-22. 120 files (10,313 lines) that cannot be reached from `src/main.tsx`.

They were moved out of `src/` into `pages-unused/`, keeping their original path, so `src/x/y.tsx` is now `pages-unused/src/x/y.tsx`. Nothing here is compiled, linted or bundled.

To restore a file, move it back along with any files it imports from this directory:

```sh
git mv pages-unused/src/<path> src/<path>
```

## Moved files

### `src/` (1)

| File | Lines | Note |
|---|---:|---|
| `App.css` | 42 |  |

### `src/components/` (3)

| File | Lines | Note |
|---|---:|---|
| `GreenYPLogo.tsx` | 132 | Unused import removed from `src/components/PublicHeader.tsx` |
| `Map.tsx` | 137 |  |
| `MetaTags.tsx` | 57 |  |

### `src/components/category/` (2)

| File | Lines | Note |
|---|---:|---|
| `CategoryCTASection.tsx` | 45 | Unused import removed from `src/pages/subscribers/CategoryPage.tsx` |
| `CategoryServicesSection.tsx` | 40 |  |

### `src/components/classifieds/` (36)

| File | Lines | Note |
|---|---:|---|
| `AdBasicDetailsStep.tsx` | 91 |  |
| `AdDetailsForm.tsx` | 176 |  |
| `AdImageUploadStep.tsx` | 99 |  |
| `AdPaymentStep.tsx` | 133 |  |
| `AdSubmitSection.tsx` | 34 |  |
| `CategoryDescriptionsDialog.tsx` | 54 |  |
| `ClassifiedPaymentContainer.tsx` | 40 |  |
| `ClassifiedSummaryCard.tsx` | 58 |  |
| `ContactForm.tsx` | 85 |  |
| `CreateAdForm.tsx` | 9 |  |
| `EmailValidationTokenForm.tsx` | 33 |  |
| `FilterControls.tsx` | 88 |  |
| `LocationForm.tsx` | 92 |  |
| `MultiStepAdForm.tsx` | 68 |  |
| `NewAdPreviewCard.tsx` | 123 |  |
| `NewOrderSummaryCard.tsx` | 88 |  |
| `PaymentConfirmationContent.tsx` | 224 |  |
| `PaymentErrorState.tsx` | 12 |  |
| `PaymentLayout.tsx` | 121 |  |
| `PaymentLoadingState.tsx` | 12 |  |
| `PricingTierInfo.tsx` | 25 |  |
| `PricingTierSelector.tsx` | 89 |  |
| `PrototypeAdPopup.tsx` | 88 |  |
| `ReactSquarePaymentCard.tsx` | 158 |  |
| `RecentClassifieds.tsx` | 25 |  |
| `SearchFormFields.tsx` | 139 |  |
| `SearchFormMainLayout.tsx` | 54 |  |
| `SearchFormSearchLayout.tsx` | 61 |  |
| `SearchResultsContent.tsx` | 58 |  |
| `SearchResultsDescription.tsx` | 55 |  |
| `SearchResultsEmptyState.tsx` | 22 |  |
| `SearchResultsErrorState.tsx` | 16 |  |
| `SearchResultsHeader.tsx` | 27 |  |
| `SearchResultsLoadingState.tsx` | 19 |  |
| `SquarePaymentForm.tsx` | 53 |  |
| `UnifiedSquarePaymentCard.tsx` | 120 |  |

### `src/components/dashboard/` (2)

| File | Lines | Note |
|---|---:|---|
| `EditBusinessInfoDialog.tsx` | 190 |  |
| `SubscriptionCard.tsx` | 56 |  |

### `src/components/dashboard/contact/` (1)

| File | Lines | Note |
|---|---:|---|
| `EditContactInfoDialog.tsx` | 150 |  |

### `src/components/dashboard/location/` (1)

| File | Lines | Note |
|---|---:|---|
| `LocationGroup.tsx` | 93 |  |

### `src/components/dashboard/payment/` (2)

| File | Lines | Note |
|---|---:|---|
| `ReactSquareUpdatePaymentDialog.tsx` | 214 |  |
| `UpdatePaymentMethodDialog.tsx` | 298 | Unused import removed from `src/pages/dashboard/Payment.tsx` |

### `src/components/listings/` (1)

| File | Lines | Note |
|---|---:|---|
| `ListingErrorState.tsx` | 27 |  |

### `src/components/payment/` (5)

| File | Lines | Note |
|---|---:|---|
| `BillingAddressForm.tsx` | 147 |  |
| `BillingContactForm.tsx` | 84 |  |
| `PaymentInformationHeader.tsx` | 30 |  |
| `PaymentMethodCard.tsx` | 53 |  |
| `SquareErrorBoundary.tsx` | 117 |  |

### `src/components/profile/` (1)

| File | Lines | Note |
|---|---:|---|
| `ProfileDetails.tsx` | 57 |  |

### `src/components/signup/` (1)

| File | Lines | Note |
|---|---:|---|
| `ErrorMessage.tsx` | 29 |  |

### `src/components/subscribers/` (2)

| File | Lines | Note |
|---|---:|---|
| `SubscriptionPaymentLayout.tsx` | 12 |  |
| `SubscriptionSummaryCard.tsx` | 54 |  |

### `src/components/subscription/` (1)

| File | Lines | Note |
|---|---:|---|
| `CategorySection.tsx` | 127 |  |

### `src/components/ui/` (23)

| File | Lines | Note |
|---|---:|---|
| `accordion.tsx` | 56 |  |
| `aspect-ratio.tsx` | 5 |  |
| `avatar.tsx` | 48 |  |
| `breadcrumb.tsx` | 115 |  |
| `carousel.tsx` | 260 | Unused import removed from `src/components/classifieds/PhotoGalleryDialog.tsx` |
| `command.tsx` | 153 |  |
| `context-menu.tsx` | 198 |  |
| `drawer.tsx` | 116 |  |
| `hover-card.tsx` | 27 |  |
| `input-otp.tsx` | 69 |  |
| `menubar.tsx` | 234 |  |
| `navigation-menu.tsx` | 128 |  |
| `progress.tsx` | 26 |  |
| `resizable.tsx` | 43 |  |
| `scroll-area.tsx` | 46 |  |
| `sheet.tsx` | 131 |  |
| `sidebar.tsx` | 761 |  |
| `slider.tsx` | 26 |  |
| `tabs.tsx` | 54 |  |
| `toggle-group.tsx` | 59 |  |
| `toggle.tsx` | 43 |  |
| `tooltip.tsx` | 28 |  |
| `use-toast.ts` | 3 |  |

### `src/data/` (1)

| File | Lines | Note |
|---|---:|---|
| `mockProfileData.ts` | 85 |  |

### `src/dev/` (4)

| File | Lines | Note |
|---|---:|---|
| `index.ts` | 8 |  |
| `palette.tsx` | 24 |  |
| `previews.tsx` | 16 |  |
| `useInitial.ts` | 16 |  |

### `src/hooks/classifieds/` (4)

| File | Lines | Note |
|---|---:|---|
| `useAdFormSubmission.ts` | 176 |  |
| `useCategoryClassifieds.ts` | 89 |  |
| `useInfiniteClassifieds.ts` | 221 |  |
| `useMultiStepAdForm.ts` | 74 |  |

### `src/hooks/` (11)

| File | Lines | Note |
|---|---:|---|
| `useContactsList.ts` | 130 |  |
| `useEmailValidation.ts` | 106 |  |
| `useHeaderText.ts` | 17 |  |
| `usePaymentInformation.ts` | 98 |  |
| `useReactSquarePaymentDialog.ts` | 15 |  |
| `useServicesData.ts` | 162 |  |
| `useSignUpPaymentParams.ts` | 125 |  |
| `useSquareForm.ts` | 71 |  |
| `useSquarePayment.ts` | 64 |  |
| `useStableSquarePayment.ts` | 87 |  |
| `useSubscriptionDataProcessor.ts` | 114 |  |

### `src/pages/` (3)

| File | Lines | Note |
|---|---:|---|
| `Index.tsx` | 12 |  |
| `ProductsPage.tsx` | 102 |  |
| `ServicesPage.tsx` | 107 |  |

### `src/pages/admin/` (1)

| File | Lines | Note |
|---|---:|---|
| `Analytics.tsx` | 35 |  |

### `src/pages/classifieds/` (1)

| File | Lines | Note |
|---|---:|---|
| `PaymentError.tsx` | 96 |  |

### `src/services/` (3)

| File | Lines | Note |
|---|---:|---|
| `businessProfileService.ts` | 65 |  |
| `emailValidationService.ts` | 97 |  |
| `paymentService.ts` | 26 |  |

### `src/types/` (4)

| File | Lines | Note |
|---|---:|---|
| `classifiedPayment.ts` | 34 |  |
| `extendedClassifiedForm.ts` | 20 |  |
| `signUpForm.ts` | 27 |  |
| `square.ts` | 48 |  |

### `src/utils/` (6)

| File | Lines | Note |
|---|---:|---|
| `profileDataConverters.ts` | 144 |  |
| `signUpConfirmationUtils.ts` | 40 |  |
| `squareConfig.ts` | 30 | Unused import removed from `src/components/payment/ReactSquareCard.tsx` |
| `squareContainerDetector.ts` | 123 |  |
| `squareRetryManager.ts` | 34 |  |
| `squareUtils.ts` | 106 |  |

`src/dev/README.md` was moved with the React Buddy files it documents.

## Unused, but left in place

| File | Reason |
|---|---|
| `src/pages/dashboard/Upgrade.tsx` | The photo gallery links to `/dashboard/upgrade`, which has no route |
| `src/components/dashboard/UpgradeHeader.tsx` | Used only by `Upgrade.tsx` |
| `src/pages/subscribers/NotFound.tsx` | Could serve as the missing 404 page |

## Unused images (not moved)

No references were found in the repository. Files in `public/` are deployed, so check for external links before removing them.

- `Federation_presidential_seal.png`
- `public/ChatGPT Image May 28, 2026, 03_04_13 PM.png`
- `public/ChatGPT Image May 28, 2026, 03_10_30 PM.png`
- `public/ChatGPT Image May 28, 2026, 04_03_40 PM.png`
- `public/ChatGPT Image May 28, 2026, 04_06_54 PM.png`
- `public/ChatGPT Image May 28, 2026, 12_41_07 PM.png`
- `public/ChatGPT Image May 29, 2026, 10_53_25 AM.png`
- `public/greenpages-logo-10.svg`
- `public/greenpages-logo-11.svg`
- `public/greenpages-logo-12.svg`
- `public/greenpages-logo-13.svg`
- `public/greenpages-logo-14.svg`
- `public/greenpages-logo-15.svg`
- `public/greenpages-logo-16.svg`
- `public/greenpages-logo-2.svg`
- `public/greenpages-logo-3.svg`
- `public/greenpages-logo-4.svg`
- `public/greenpages-logo-5.svg`
- `public/greenpages-logo-6.svg`
- `public/greenpages-logo-7.svg`
- `public/greenpages-logo-8.svg`
- `public/greenpages-logo-9.svg`
- `public/greenpages-logo.svg`
- `public/greenpages_logo1.png`
- `public/greenpages_main_logo.png`
- `public/greenpages_stacked_logos.png`
- `public/mainpage-banner.png`
- `public/placeholder.svg`
- `src/1-greenyp-og-image.png`
- `src/1-greenyp-og-image.webp`
- `src/2-greenyp-og-image.png`
- `src/2-greenyp-og-image.webp`
- `src/3-greenyp-og-image.jpeg`
- `src/3-greenyp-og-image.png`
- `src/4-greenyp-og-image.png`
- `src/5-greenyp-og-image.png`
- `src/6-greenyp-og-image.png`
- `src/assets/greenpages-splash.png`
- `src/assets/greenyp-logo.png` (imported by `PublicHeader.tsx`, but the import is never used)
