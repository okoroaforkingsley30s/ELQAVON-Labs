# ELQAVON-TECH-01 TypeScript Debt Register

Baseline: 167 errors at Git `30fd3f6`; current worktree: 158 errors. No SEO implementation diagnostics. The inventory lists all 158 diagnostic headers by file, line, column, code, and first-line compiler message. Indented explanatory continuation lines are omitted; they are context for the preceding diagnostic, not additional errors.

## Remediation order

1. **High — shared UI prop typing.** Repair wrapper component types in `src/components/ui/*` and `button.jsx` first; these account for many cascading prop errors in auth, forms, admin and page components. Keep actual runtime usage intact and add precise prop interfaces.
2. **High — authentication and submission paths.** Recheck `src/pages/Login.jsx`, `Register.jsx`, `ForgotPassword.jsx`, `ResetPassword.jsx`, `Contact.jsx`, and `src/components/careers/JobApplicationModal.jsx` after shared UI types are repaired; validate form value/event types and Supabase request results.
3. **High — admin data and mutation types.** Type API entities in `Dashboard.jsx`, `PortfolioPreview.jsx`, and `AdminCrudList.jsx`; resolve mutation return/argument types before changing CRUD behavior.
4. **Medium — remaining public presentation wrappers.** Fix propagated button/card prop issues in Home, About, Careers, Portfolio, and CTA components after shared components.

Release risk: the error count itself is not evidence of runtime defects, and production build/lint pass. However, auth/form submissions and admin CRUD are affected modules, so those flows remain a release qualification risk until browser regression tests and accurate types pass. The current evidence cannot classify these issues as harmless.

## Counts by module

| Module | Errors | Risk area |
|---|---:|---|
| `src/components/admin/AdminCrudList.jsx` | 23 | High: auth, submission or admin data path |
| `src/components/careers/JobApplicationModal.jsx` | 17 | High: auth, submission or admin data path |
| `src/components/home/CTASection.jsx` | 2 | Medium: public presentation component typing |
| `src/components/home/HeroSection.jsx` | 2 | Medium: public presentation component typing |
| `src/components/home/MediaShowcase.jsx` | 1 | Medium: public presentation component typing |
| `src/components/home/PortfolioPreview.jsx` | 1 | Medium: public presentation component typing |
| `src/components/ui/button.jsx` | 4 | High: shared UI prop typing; broad cascade |
| `src/components/ui/dialog.jsx` | 5 | High: shared UI prop typing; broad cascade |
| `src/components/ui/input.jsx` | 2 | High: shared UI prop typing; broad cascade |
| `src/components/ui/input-otp.jsx` | 6 | High: shared UI prop typing; broad cascade |
| `src/components/ui/label.jsx` | 1 | High: shared UI prop typing; broad cascade |
| `src/components/ui/select.jsx` | 12 | High: shared UI prop typing; broad cascade |
| `src/components/ui/switch.jsx` | 1 | High: shared UI prop typing; broad cascade |
| `src/components/ui/textarea.jsx` | 1 | High: shared UI prop typing; broad cascade |
| `src/pages/About.jsx` | 1 | Medium: public presentation component typing |
| `src/pages/admin/Dashboard.jsx` | 8 | High: auth, submission or admin data path |
| `src/pages/Careers.jsx` | 1 | Medium: public presentation component typing |
| `src/pages/Contact.jsx` | 38 | High: auth, submission or admin data path |
| `src/pages/ForgotPassword.jsx` | 3 | High: auth, submission or admin data path |
| `src/pages/Login.jsx` | 5 | High: auth, submission or admin data path |
| `src/pages/Portfolio.jsx` | 1 | Medium: public presentation component typing |
| `src/pages/Register.jsx` | 17 | High: auth, submission or admin data path |
| `src/pages/ResetPassword.jsx` | 5 | High: auth, submission or admin data path |
| `src/pages/Services.jsx` | 1 | Medium: public presentation component typing |

## Complete diagnostic inventory

| # | File | Line:column | Code | Compiler message |
|---:|---|---:|---|---|
| 1 | `src/components/admin/AdminCrudList.jsx` | 34:20 | `TS2339` | Property 'id' does not exist on type 'void'. |
| 2 | `src/components/admin/AdminCrudList.jsx` | 34:24 | `TS2339` | Property 'data' does not exist on type 'void'. |
| 3 | `src/components/admin/AdminCrudList.jsx` | 62:29 | `TS2345` | Argument of type '{ id: any; data: {}; }' is not assignable to parameter of type 'void'. |
| 4 | `src/components/admin/AdminCrudList.jsx` | 64:29 | `TS2345` | Argument of type '{}' is not assignable to parameter of type 'void'. |
| 5 | `src/components/admin/AdminCrudList.jsx` | 100:20 | `TS2322` | Type '{ placeholder: string; value: string; onChange: (e: any) => void; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 6 | `src/components/admin/AdminCrudList.jsx` | 102:12 | `TS2322` | Type '{ children: (string \| Element)[]; onClick: () => void; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 7 | `src/components/admin/AdminCrudList.jsx` | 135:24 | `TS2322` | Type '{ children: Element; variant: string; size: string; onClick: () => void; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 8 | `src/components/admin/AdminCrudList.jsx` | 138:24 | `TS2322` | Type '{ children: Element; variant: string; size: string; onClick: () => void; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 9 | `src/components/admin/AdminCrudList.jsx` | 151:10 | `TS2322` | Type '{ children: Element[]; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 10 | `src/components/admin/AdminCrudList.jsx` | 152:12 | `TS2741` | Property 'className' is missing in type '{ children: Element; }' but required in type '{ [x: string]: any; className: any; }'. |
| 11 | `src/components/admin/AdminCrudList.jsx` | 153:14 | `TS2559` | Type '{ children: any[]; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 12 | `src/components/admin/AdminCrudList.jsx` | 158:18 | `TS2322` | Type '{ children: any; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 13 | `src/components/admin/AdminCrudList.jsx` | 160:29 | `TS2322` | Type '{ value: any; onChange: (e: any) => void; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 14 | `src/components/admin/AdminCrudList.jsx` | 163:21 | `TS2322` | Type '{ value: any; onChange: (e: any) => void; placeholder: any; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 15 | `src/components/admin/AdminCrudList.jsx` | 170:22 | `TS2322` | Type '{ children: Element; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 16 | `src/components/admin/AdminCrudList.jsx` | 171:22 | `TS2559` | Type '{ children: any; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 17 | `src/components/admin/AdminCrudList.jsx` | 172:50 | `TS2322` | Type '{ children: any; key: any; value: any; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 18 | `src/components/admin/AdminCrudList.jsx` | 176:27 | `TS2322` | Type '{ checked: boolean; onCheckedChange: (v: any) => void; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 19 | `src/components/admin/AdminCrudList.jsx` | 191:30 | `TS2322` | Type '{ value: any; readOnly: true; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 20 | `src/components/admin/AdminCrudList.jsx` | 196:21 | `TS2322` | Type '{ type: any; value: any; required: any; placeholder: any; onChange: (e: any) => void; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 21 | `src/components/admin/AdminCrudList.jsx` | 206:14 | `TS2741` | Property 'className' is missing in type '{ children: Element[]; }' but required in type '{ [x: string]: any; className: any; }'. |
| 22 | `src/components/admin/AdminCrudList.jsx` | 207:16 | `TS2322` | Type '{ children: string; type: string; variant: string; onClick: () => void; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 23 | `src/components/admin/AdminCrudList.jsx` | 208:16 | `TS2322` | Type '{ children: string; type: string; disabled: boolean; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 24 | `src/components/careers/JobApplicationModal.jsx` | 39:31 | `TS2339` | Property 'JobApplication' does not exist on type '{}'. |
| 25 | `src/components/careers/JobApplicationModal.jsx` | 61:8 | `TS2322` | Type '{ children: Element[]; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 26 | `src/components/careers/JobApplicationModal.jsx` | 62:10 | `TS2741` | Property 'className' is missing in type '{ children: Element[]; }' but required in type '{ [x: string]: any; className: any; }'. |
| 27 | `src/components/careers/JobApplicationModal.jsx` | 63:12 | `TS2322` | Type '{ children: any[]; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 28 | `src/components/careers/JobApplicationModal.jsx` | 75:16 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 29 | `src/components/careers/JobApplicationModal.jsx` | 76:22 | `TS2322` | Type '{ value: string; onChange: (e: any) => void; placeholder: string; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 30 | `src/components/careers/JobApplicationModal.jsx` | 79:16 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 31 | `src/components/careers/JobApplicationModal.jsx` | 80:22 | `TS2322` | Type '{ type: string; value: string; onChange: (e: any) => void; placeholder: string; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 32 | `src/components/careers/JobApplicationModal.jsx` | 86:16 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 33 | `src/components/careers/JobApplicationModal.jsx` | 87:22 | `TS2322` | Type '{ value: string; onChange: (e: any) => void; placeholder: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 34 | `src/components/careers/JobApplicationModal.jsx` | 90:16 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 35 | `src/components/careers/JobApplicationModal.jsx` | 91:22 | `TS2322` | Type '{ value: string; onChange: (e: any) => void; placeholder: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 36 | `src/components/careers/JobApplicationModal.jsx` | 96:14 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 37 | `src/components/careers/JobApplicationModal.jsx` | 115:14 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 38 | `src/components/careers/JobApplicationModal.jsx` | 117:15 | `TS2322` | Type '{ value: string; onChange: (e: any) => void; placeholder: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 39 | `src/components/careers/JobApplicationModal.jsx` | 125:14 | `TS2322` | Type '{ children: string; type: string; variant: string; onClick: any; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 40 | `src/components/careers/JobApplicationModal.jsx` | 126:14 | `TS2322` | Type '{ children: string; type: string; disabled: boolean; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 41 | `src/components/home/CTASection.jsx` | 29:14 | `TS2322` | Type '{ children: (string \| Element)[]; size: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 42 | `src/components/home/CTASection.jsx` | 35:14 | `TS2322` | Type '{ children: string; size: string; variant: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 43 | `src/components/home/HeroSection.jsx` | 121:20 | `TS2322` | Type '{ children: (string \| Element)[]; size: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 44 | `src/components/home/HeroSection.jsx` | 130:20 | `TS2322` | Type '{ children: string; size: string; variant: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 45 | `src/components/home/MediaShowcase.jsx` | 76:14 | `TS2322` | Type '{ children: (string \| Element)[]; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 46 | `src/components/home/PortfolioPreview.jsx` | 12:38 | `TS2339` | Property 'Project' does not exist on type '{}'. |
| 47 | `src/components/ui/button.jsx` | 37:36 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 48 | `src/components/ui/button.jsx` | 37:47 | `TS2339` | Property 'variant' does not exist on type '{}'. |
| 49 | `src/components/ui/button.jsx` | 37:56 | `TS2339` | Property 'size' does not exist on type '{}'. |
| 50 | `src/components/ui/button.jsx` | 37:62 | `TS2339` | Property 'asChild' does not exist on type '{}'. |
| 51 | `src/components/ui/dialog.jsx` | 17:43 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 52 | `src/components/ui/dialog.jsx` | 28:43 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 53 | `src/components/ui/dialog.jsx` | 28:54 | `TS2339` | Property 'children' does not exist on type '{}'. |
| 54 | `src/components/ui/dialog.jsx` | 69:41 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 55 | `src/components/ui/dialog.jsx` | 77:47 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 56 | `src/components/ui/input-otp.jsx` | 7:38 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 57 | `src/components/ui/input-otp.jsx` | 7:49 | `TS2339` | Property 'containerClassName' does not exist on type '{}'. |
| 58 | `src/components/ui/input-otp.jsx` | 8:4 | `TS2322` | Type '{ ref: ForwardedRef<any>; containerClassName: string; className: string; }' is not assignable to type 'IntrinsicAttributes & (OTPInputProps & RefAttributes<HTMLInputElement>)'. |
| 59 | `src/components/ui/input-otp.jsx` | 16:43 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 60 | `src/components/ui/input-otp.jsx` | 21:42 | `TS2339` | Property 'index' does not exist on type '{}'. |
| 61 | `src/components/ui/input-otp.jsx` | 21:49 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 62 | `src/components/ui/input.jsx` | 5:35 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 63 | `src/components/ui/input.jsx` | 5:46 | `TS2339` | Property 'type' does not exist on type '{}'. |
| 64 | `src/components/ui/label.jsx` | 11:35 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 65 | `src/components/ui/select.jsx` | 15:43 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 66 | `src/components/ui/select.jsx` | 15:54 | `TS2339` | Property 'children' does not exist on type '{}'. |
| 67 | `src/components/ui/select.jsx` | 31:50 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 68 | `src/components/ui/select.jsx` | 41:52 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 69 | `src/components/ui/select.jsx` | 52:43 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 70 | `src/components/ui/select.jsx` | 52:54 | `TS2339` | Property 'children' does not exist on type '{}'. |
| 71 | `src/components/ui/select.jsx` | 52:64 | `TS2339` | Property 'position' does not exist on type '{}'. |
| 72 | `src/components/ui/select.jsx` | 76:41 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 73 | `src/components/ui/select.jsx` | 84:40 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 74 | `src/components/ui/select.jsx` | 84:51 | `TS2339` | Property 'children' does not exist on type '{}'. |
| 75 | `src/components/ui/select.jsx` | 85:4 | `TS2741` | Property 'value' is missing in type '{ children: Element[]; ref: ForwardedRef<any>; className: string; }' but required in type 'SelectItemProps'. |
| 76 | `src/components/ui/select.jsx` | 102:45 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 77 | `src/components/ui/switch.jsx` | 6:36 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 78 | `src/components/ui/textarea.jsx` | 5:38 | `TS2339` | Property 'className' does not exist on type '{}'. |
| 79 | `src/pages/About.jsx` | 208:14 | `TS2322` | Type '{ children: (string \| Element)[]; size: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 80 | `src/pages/admin/Dashboard.jsx` | 26:111 | `TS2339` | Property 'Project' does not exist on type '{}'. |
| 81 | `src/pages/admin/Dashboard.jsx` | 27:111 | `TS2339` | Property 'ContactRequest' does not exist on type '{}'. |
| 82 | `src/pages/admin/Dashboard.jsx` | 28:105 | `TS2339` | Property 'BlogPost' does not exist on type '{}'. |
| 83 | `src/pages/admin/Dashboard.jsx` | 29:103 | `TS2339` | Property 'TeamMember' does not exist on type '{}'. |
| 84 | `src/pages/admin/Dashboard.jsx` | 30:111 | `TS2339` | Property 'Service' does not exist on type '{}'. |
| 85 | `src/pages/admin/Dashboard.jsx` | 31:119 | `TS2339` | Property 'Testimonial' does not exist on type '{}'. |
| 86 | `src/pages/admin/Dashboard.jsx` | 32:111 | `TS2339` | Property 'Partner' does not exist on type '{}'. |
| 87 | `src/pages/admin/Dashboard.jsx` | 33:119 | `TS2339` | Property 'Certificate' does not exist on type '{}'. |
| 88 | `src/pages/Careers.jsx` | 145:14 | `TS2322` | Type '{ children: string; size: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 89 | `src/pages/Contact.jsx` | 45:33 | `TS2339` | Property 'ContactRequest' does not exist on type '{}'. |
| 90 | `src/pages/Contact.jsx` | 144:22 | `TS2322` | Type '{ children: string; htmlFor: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 91 | `src/pages/Contact.jsx` | 145:28 | `TS2322` | Type '{ id: string; autoComplete: string; placeholder: string; value: string; onChange: (event: any) => void; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 92 | `src/pages/Contact.jsx` | 148:22 | `TS2322` | Type '{ children: string; htmlFor: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 93 | `src/pages/Contact.jsx` | 149:28 | `TS2322` | Type '{ id: string; autoComplete: string; placeholder: string; value: string; onChange: (event: any) => void; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 94 | `src/pages/Contact.jsx` | 152:22 | `TS2322` | Type '{ children: string; htmlFor: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 95 | `src/pages/Contact.jsx` | 153:28 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; placeholder: string; value: string; onChange: (event: any) => void; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 96 | `src/pages/Contact.jsx` | 156:22 | `TS2322` | Type '{ children: string; htmlFor: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 97 | `src/pages/Contact.jsx` | 157:28 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; placeholder: string; value: string; onChange: (event: any) => void; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 98 | `src/pages/Contact.jsx` | 163:22 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 99 | `src/pages/Contact.jsx` | 165:24 | `TS2559` | Type '{ children: Element; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 100 | `src/pages/Contact.jsx` | 166:24 | `TS2559` | Type '{ children: Element[]; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 101 | `src/pages/Contact.jsx` | 167:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 102 | `src/pages/Contact.jsx` | 168:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 103 | `src/pages/Contact.jsx` | 169:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 104 | `src/pages/Contact.jsx` | 170:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 105 | `src/pages/Contact.jsx` | 171:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 106 | `src/pages/Contact.jsx` | 172:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 107 | `src/pages/Contact.jsx` | 173:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 108 | `src/pages/Contact.jsx` | 174:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 109 | `src/pages/Contact.jsx` | 179:22 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 110 | `src/pages/Contact.jsx` | 181:24 | `TS2559` | Type '{ children: Element; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 111 | `src/pages/Contact.jsx` | 182:24 | `TS2559` | Type '{ children: Element[]; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 112 | `src/pages/Contact.jsx` | 183:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 113 | `src/pages/Contact.jsx` | 184:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 114 | `src/pages/Contact.jsx` | 185:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 115 | `src/pages/Contact.jsx` | 186:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 116 | `src/pages/Contact.jsx` | 191:22 | `TS2322` | Type '{ children: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 117 | `src/pages/Contact.jsx` | 193:24 | `TS2559` | Type '{ children: Element; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 118 | `src/pages/Contact.jsx` | 194:24 | `TS2559` | Type '{ children: Element[]; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 119 | `src/pages/Contact.jsx` | 195:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 120 | `src/pages/Contact.jsx` | 196:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 121 | `src/pages/Contact.jsx` | 197:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 122 | `src/pages/Contact.jsx` | 198:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 123 | `src/pages/Contact.jsx` | 199:26 | `TS2322` | Type '{ children: string; value: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 124 | `src/pages/Contact.jsx` | 206:20 | `TS2322` | Type '{ children: string; htmlFor: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 125 | `src/pages/Contact.jsx` | 208:21 | `TS2322` | Type '{ id: string; placeholder: string; value: string; onChange: (event: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 126 | `src/pages/Contact.jsx` | 217:18 | `TS2322` | Type '{ children: (string \| Element)[]; type: string; disabled: boolean; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 127 | `src/pages/ForgotPassword.jsx` | 46:14 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 128 | `src/pages/ForgotPassword.jsx` | 50:17 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; autoFocus: true; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 129 | `src/pages/ForgotPassword.jsx` | 62:12 | `TS2322` | Type '{ children: string \| Element; type: string; className: string; disabled: boolean; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 130 | `src/pages/Login.jsx` | 49:12 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 131 | `src/pages/Login.jsx` | 53:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; autoFocus: true; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 132 | `src/pages/Login.jsx` | 67:14 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 133 | `src/pages/Login.jsx` | 75:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 134 | `src/pages/Login.jsx` | 86:10 | `TS2322` | Type '{ children: string \| Element; type: string; className: string; disabled: boolean; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 135 | `src/pages/Portfolio.jsx` | 324:14 | `TS2322` | Type '{ children: (string \| Element)[]; size: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 136 | `src/pages/Register.jsx` | 88:12 | `TS2322` | Type '{ children: Element; maxLength: number; value: string; onChange: Dispatch<SetStateAction<string>>; autoFocus: true; autoComplete: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 137 | `src/pages/Register.jsx` | 95:14 | `TS2559` | Type '{ children: Element[]; }' has no properties in common with type 'IntrinsicAttributes & RefAttributes<any>'. |
| 138 | `src/pages/Register.jsx` | 96:29 | `TS2322` | Type '{ index: number; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 139 | `src/pages/Register.jsx` | 97:29 | `TS2322` | Type '{ index: number; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 140 | `src/pages/Register.jsx` | 98:29 | `TS2322` | Type '{ index: number; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 141 | `src/pages/Register.jsx` | 99:29 | `TS2322` | Type '{ index: number; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 142 | `src/pages/Register.jsx` | 100:29 | `TS2322` | Type '{ index: number; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 143 | `src/pages/Register.jsx` | 101:29 | `TS2322` | Type '{ index: number; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 144 | `src/pages/Register.jsx` | 105:10 | `TS2322` | Type '{ children: string \| Element; className: string; onClick: () => Promise<void>; disabled: boolean; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 145 | `src/pages/Register.jsx` | 143:8 | `TS2322` | Type '{ children: (string \| Element)[]; variant: string; className: string; onClick: () => void; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 146 | `src/pages/Register.jsx` | 169:12 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 147 | `src/pages/Register.jsx` | 173:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; autoFocus: true; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 148 | `src/pages/Register.jsx` | 186:12 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 149 | `src/pages/Register.jsx` | 190:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 150 | `src/pages/Register.jsx` | 202:12 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 151 | `src/pages/Register.jsx` | 206:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 152 | `src/pages/Register.jsx` | 217:10 | `TS2322` | Type '{ children: string \| Element; type: string; className: string; disabled: boolean; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 153 | `src/pages/ResetPassword.jsx` | 46:12 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 154 | `src/pages/ResetPassword.jsx` | 50:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; autoFocus: true; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 155 | `src/pages/ResetPassword.jsx` | 63:12 | `TS2322` | Type '{ children: string; htmlFor: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 156 | `src/pages/ResetPassword.jsx` | 67:15 | `TS2322` | Type '{ id: string; type: string; autoComplete: string; placeholder: string; value: string; onChange: (e: any) => void; className: string; required: true; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 157 | `src/pages/ResetPassword.jsx` | 78:10 | `TS2322` | Type '{ children: string \| Element; type: string; className: string; disabled: boolean; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
| 158 | `src/pages/Services.jsx` | 85:14 | `TS2322` | Type '{ children: (string \| Element)[]; size: string; className: string; }' is not assignable to type 'IntrinsicAttributes & RefAttributes<any>'. |
