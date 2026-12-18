# Semantic HTML and Accessibility Audit

## Status

The findings reviewed in this audit have been addressed. The application has one main landmark in `src/app/App.tsx`; page wrappers no longer add nested main landmarks.

| File | Finding | Resolution |
| --- | --- | --- |
| `src/features/nannies/components/NannyFilter/NannyFilters.tsx` | Visible filter label was not associated with its control. | Connected the label to the sort trigger. |
| `src/components/Modal/Modal.tsx` | Keyboard focus could leave an open modal. | Added Tab and Shift+Tab focus trapping while retaining Escape close and focus restoration. |
| `src/components/TimePicker/TimePicker.tsx` | Custom listbox had incomplete keyboard, focus, and ARIA behavior; its visual default did not match the empty form value. | Added active descendant navigation, focus handling, listbox relationships, validation announcements, and kept an empty value unselected until the user chooses a time. |
| `src/features/nannies/components/NannyCard/NannyCard.tsx` | Decorative SVG icons could be announced without useful names. | Marked decorative SVGs as hidden from assistive technology. |
| `src/pages/Nannies/Nannies.tsx`, `src/pages/Favorites/Favorites.tsx` | Page wrappers nested main landmarks inside the application main landmark. | Changed page wrappers to neutral divs; the shared main landmark remains in `App.tsx`. |

No CSS, visual styles, or component dimensions were changed for these accessibility fixes.
