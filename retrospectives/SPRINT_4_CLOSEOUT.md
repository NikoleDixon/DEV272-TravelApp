# Sprint 4 Closeout — Team Roovia / Roovia

**Sprint dates:** Dec 1 – Dec 8, 2026
**Closeout commit:** TBD
**Board:** [<link to the GitHub Project>](https://github.com/users/NikoleDixon/projects/5)
**Attendees at closeout:** Nikole Dixon, Lizbeth Garcia, Jaqueline Navarro

## 1. Sprint goal and outcome

**Goal (from planning):** 
Finalize and debug Roovia by completing testing, fixing bugs, improving the user experience, updating the project documentation, and preparing the app for the final presentation and delivery.

**Outcome:**
The team completed UAT, fixed multiple bugs, improved the user experience, expanded automated testing, and prepared the app for the final presentation. Some known issues and accessibility improvements remain in the backlog for future development.

## 2. Completed

| Issue | Title | Owner | PR | Reviewer |
| --- | --- | --- | --- | --- |
| #88 | Add user stories to the Software Development Plan | Jaqueline | #111 | Nikole |
| #88 | UAT results 1 complete | Nikole | #112 | Jaqueline |
| #108 | Fix duplicate tabs | Jaqueline | #113 | Nikole |
| #110 | Fix Keep Exploring button | Jaqueline | #114 | Nikole |
| #115 | Fix missing destination images in Trip Cards | Jaqueline | #116 | Nikole |
| — | Fix duplicate Roovia heading in Profile tab | Nikole | #136 | Lizbeth |
| — | Fix Bucket List title and subtitle font | Nikole | #137 | Lizbeth |
| #120 | Correct destination trip button wording | Lizbeth | #138 | Nikole |
| #118 | Remove color mode button from destination page | Lizbeth | #139 | Jaqueline |
| #119 | Fix destination Plan Trip navigation | Lizbeth | #140 | Jaqueline |
| — | Fix Trip Details cover image layout | Jaqueline | #141 | Lizbeth |
| #127 | Fix trip date validation | Jaqueline | #142 | Lizbeth |
| #135 | Add Delete Trip button | Jaqueline | #143 | Lizbeth |
| — | Add Tester 2 UAT results and feedback | Jaqueline | #148 | Lizbeth |
| — | Add Tester 3 results | Lizbeth | #149 | Jaqueline |
| #129 | Automatically add selected destinations to trips | Jaqueline | #150 | Lizbeth |
| — | Add show/hide password functionality | Nikole | #151 | Jaqueline |
| #145 | Improve Dark Mode color palette | Jaqueline | #152 | Nikole |
| — | Remove console logs | Nikole | #153 | Jaqueline |
| #128 | Add warning for trips longer than 62 days | Jaqueline | #154 | Nikole |
| — | Add profile avatar selection | Nikole | #155 | Jaqueline |
| — | Fix Explore All Destinations heading font | Lizbeth | #156 | Nikole |
| — | Remove TODO and unnecessary href | Nikole | #157 | Jaqueline |
| — | Align Destination Details buttons | Lizbeth | #158 | Nikole |
| #130 | Add destination search to trip forms | Jaqueline | #159 | Nikole |
| — | Expand screen and validation coverage | Lizbeth | #161 | Nikole |
| — | Add error boundaries to app screens | Lizbeth | #162 | Jaqueline |
| #34 | Add Button, EmptyState and ErrorMessage component tests | Jaqueline | #167 | Nikole |
| #165 | Improve Plan Trip guest view accessibility | Jaqueline | #168 | Nikole |
| — | Improve header consistency and tab icons | Nikole | #170 | Jaqueline |
| — | Add offline support and improve root layout theming | Nikole | #171 | Jaqueline |
| — | Update app logo and remove default Expo assets | Nikole | #172 | Jaqueline |
| — | Fix ESLint warnings and errors | Nikole | #173 | Jaqueline |
| — | fix: polish fix all styling to be consistent| Nikole | #174 | Jaqueline |
## 3. Unfinished or carried over

| Issue | Title | Owner | Status | Why, and what happens next |
| --- | --- | --- | --- | --- |
| #144 | Keyboard does not dismiss after searching in Explore | Lizbeth | Backlog | Remains unresolved. Improve keyboard dismissal in a future update. |
| #123 | Destinations only support one category | Unassigned | Backlog | Deferred due to time constraints. Add support for multiple categories in the future. |
| #125 | Slow image loading throughout the app | Unassigned | Backlog | Deferred due to time constraints. Improve image loading and caching. |
| #131 | Trip forms display all destinations instead of Bucket List items | Unassigned | Backlog | Deferred due to time constraints. Review whether this change is needed. |
| #132 | No limit on destinations per trip | Unassigned | Backlog | Deferred due to time constraints. Define and implement a destination limit. |
| #134 | Trip editing happens on a separate screen | Unassigned | Backlog | Deferred due to time constraints. Consider allowing users to edit trips directly. |
| #147 | Add email verification during sign-up | Unassigned | Backlog | Suggested during UAT. Consider implementing email verification in a future update. |
| #163 | Explore text cut off and scrolling issues at 200% | Unassigned | Backlog | Accessibility issue remains unresolved. Improve the layout and scrolling for large text. |
| #164 | Bucket List text and layout issues at 200% | Unassigned | Backlog | Accessibility issue remains unresolved. Improve the layout for large text. |
| #166 | Shared header app name is cut off at 200% | Unassigned | Backlog | Accessibility issue remains unresolved. Adjust the shared header to support large text. |

These issues remain in the project backlog for future improvements, as Sprint 4 is the final sprint of the project.

## 4. Bugs and blockers

| Issue | Title | Impact (blocking / moderate / minor) | Owner | Status |
| ----- | ----- | ------------------------------------ | ----- | ------ |
| #108 | Duplicate tabs when editing a trip | moderate | Jaqueline | Fixed in #113 |
| #110 | Keep Exploring button not working correctly | moderate | Jaqueline | Fixed in #114 |
| #115 | Missing destination images in Trip Cards | minor | Jaqueline | Fixed in #116 |
| — | Duplicate Roovia heading in Profile | minor | Nikole | Fixed in #136 |
| — | Incorrect Bucket List title and subtitle fonts | minor | Nikole | Fixed in #137 |
| #120 | Incorrect destination trip button wording | minor | Lizbeth | Fixed in #138 |
| #118 | Unnecessary color mode button on destination page | minor | Lizbeth | Fixed in #139 |
| #119 | Incorrect Plan Trip navigation | moderate | Lizbeth | Fixed in #140 |
| — | Incorrect Trip Details cover image layout | minor | Jaqueline | Fixed in #141 |
| #127 | Trip form allows users to select past dates | moderate | Jaqueline | Fixed in #142 |
| #135 | Missing Delete Trip functionality | moderate | Jaqueline | Fixed in #143 |
| #129 | Selected destinations not automatically added to trips | moderate | Jaqueline | Fixed in #150 |
| — | Missing show/hide password functionality | minor | Nikole | Fixed in #151 |
| #145 | Dark Mode color contrast issues | moderate | Jaqueline | Fixed in #152 |
| #128 | Missing warning for trips longer than 62 days | moderate | Jaqueline | Fixed in #154 |
| — | Profile avatar issues | minor | Nikole | Fixed in #155 |
| — | Incorrect Explore All Destinations heading font | minor | Lizbeth | Fixed in #156 |
| — | Incorrect Destination Details button alignment | minor | Lizbeth | Fixed in #158 |
| #130 | Missing destination search in trip forms | moderate | Jaqueline | Fixed in #159 |
| #165 | Plan Trip guest view layout issues with large text | moderate | Jaqueline | Fixed in #168 |
| — | Inconsistent screen headers and tab icons | minor | Nikole | Fixed in #170 |
| — | Incomplete offline support and airplane mode handling | moderate | Nikole | Fixed in #171 |
| — | Incorrect splash screen logo and default Expo assets | minor | Nikole | Fixed in #172 |
| — | ESLint warnings and errors in testing files | minor | Nikole | Fixed in #173 |
| #144 | Keyboard does not dismiss after searching in Explore | moderate | Lizbeth | Unresolved |
| #123 | Destinations only support one category | minor | Unassigned | Known issue |
| #125 | Slow image loading throughout the app | minor | Unassigned | Known issue |
| #131 | Trip forms display all destinations instead of Bucket List items | minor | Unassigned | Known issue |
| #132 | No limit on destinations per trip | minor | Unassigned | Known issue |
| #134 | Trip editing happens on a separate screen | minor | Unassigned | Known issue |
| #163 | Explore text cut off and scrolling issues at 200% | moderate | Unassigned | Unresolved |
| #164 | Bucket List text and layout issues at 200% | moderate | Unassigned | Unresolved |
| #166 | Shared header app name is cut off at 200% | minor | Unassigned | Unresolved |

## 5. Retrospective

**What worked well**
- Assigning bug fixes based on the tabs each team member
  originally developed worked well because we were already
  familiar with the code.
- Testing the app with three external users helped us identify
  bugs and usability issues that we had not noticed before.
- The team worked together to fix bugs and review PRs.
- Automated testing helped us verify that our changes did
  not affect existing functionality.

**What did not work well**

- Some usability issues were not identified until User
  Acceptance Testing.
- Several bug fixes and PR reviews were concentrated
  during the last days of the sprint.

**Kudos**
- Lizbeth to Jaqueline and Nikole — For taking responsibility for the final presentation while she was traveling and unable to attend.
- Jaqueline to Nikole and Lizbeth — For taking the time to review, test, and approve my PRs, always being responsive in the team chat, and helping me whenever I had questions.
- Jaqueline to Nikole — For organizing the team's tasks, taking the initiative to guide us throughout the entire project, and always keeping the team on track.
- Jaqueline to Nikole and Lizbeth — For always giving their best, showing dedication throughout the project, and even working late to make sure all tasks were completed on time.
- Nikole to Jaqueline - Great job doing the presentation! it looks very polished.
- Nikole to Jaqueline - Thank you for working so hard to review all of my PRs

**Action items for next sprint**
- Not applicable. Sprint 4 is the final sprint of the project.

## 6. Next sprint priorities

- Not applicable. Sprint 4 is the final sprint of the project.

## 7. Hours (team total, approximate)

| Member | Hours | Focus                  |
| ------ | ----- | ---------------------- |
| Lizbeth | 10 | Explore tab bug fixes, Quality and Testing validation |
| Jaqueline | 25 | UAT, trip functionality bug fixes, accessibility, component tests, documentation, and final presentation |
| Nikole | 20 | Polish, regression checklist, UAT, bug fixes, readme, presentation

## 8. Regression checklist results

- ✅ Cold start on iOS and Android (or Expo Go on both if that is what you have)
- ✅ Every screen opens; every tab; back navigation from every detail
- ✅ Every list: loading, empty, error states visible (airplane mode)
- ✅ Every form: rejects bad input with messages; accepts good input; server error surfaces
- ✅ Advanced feature works on a real phone, permission denied path included
- ✅ No console.error or LogBox warnings during the smoke test
- ✅ pnpm lint && pnpm format:check && pnpm exec tsc --noEmit && pnpm test green
- ✅ README setup works on a clean clone

## 9. Whole-project retrospective

**What worked well throughout the project**
- Communication and collaboration between team members.
- Organizing our tasks using GitHub Issues and the project board.
- Reviewing and testing each other's pull requests.
- Creating wireframes before starting development helped us establish a clear  direction for the app.
- Supporting each other when we had questions or technical issues.

**What we could have done better**
- Start working earlier on tasks that other team members depended on.
- Include accessibility testing from the beginning.
- Identify usability issues earlier in the development process.
- Allow more time for final testing and bug fixes.

**What we learned**
- How to work collaboratively using GitHub, branches, pull requests, and code reviews.
- How to build a mobile application using React Native, Expo, Supabase, and TanStack Query.
- The importance of automated testing, accessibility,and user feedback.
- How to organize and manage a software development project through multiple sprints.

**What we would do differently in future projects**
- Start accessibility and usability testing earlier.
- Identify task dependencies during sprint planning.
- Include more automated tests throughout development.
- Schedule user testing before the final sprint to allow more time for improvements.