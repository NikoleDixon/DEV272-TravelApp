# Roovia — User Acceptance Testing (UAT)

## User Acceptance Testing

### Legend
- **Pending:** The test has not been completed.
- **🟢 Pass:** The feature works as expected.
- **🔴 Fail:** The feature does not work as expected.

- 🔵 Blue: Styling issue - should be udpated for MVP
- 🟠 Orange: Should update for MVP - updated or delete functionality
- 🟣 Purple: Is this needed for MVP?

## User Stories

| # | User Story | Steps | Expected | Result | Issue |
|---|---|---|---|---|---|
| US-01 | As a user, I want to browse destinations and view their details so that I can discover new places to visit. | Open Explore, scroll through the destinations, and select one. | Destinations are displayed, and the selected destination shows its details. | Pending | — |
| US-02 | As a user, I want to search for destinations by name so that I can find a specific place. | Open Explore and enter a destination name in the search bar. | Matching destinations are displayed. | Pending | — |
| US-03 | As a user, I want to filter destinations by category so that I can find places that match my interests. | Open Explore and select a category. | Only destinations from the selected category are displayed. | Pending | — |
| US-04 | As a new user, I want to create an account so that I can save my travel information. | Open Profile, select Sign Up, try an invalid form, then enter valid information and submit. | Invalid information is rejected, and a new account is created with valid information. | Pending | — |
| US-05 | As a registered user, I want to sign in so that I can access my saved destinations and trips. | Open Profile, try incorrect credentials, then sign in with a valid email and password. | Incorrect credentials are rejected. With valid credentials, the user can access their account, saved destinations, and trips. | Pending | — |
| US-06 | As a signed-in user, I want to sign out so that I can keep my account secure. | Open Profile and select Sign Out. | The user is signed out and can no longer access personal data. | Pending | — |
| US-07 | As a user, I want to switch between Light and Dark Mode so that I can use my preferred theme. | Open Profile, change the theme, visit other tabs, and restart the app. | The theme changes across the app and stays saved after restarting. | Pending | — |
| US-08 | As a signed-in user, I want to save and view my favorite destinations so that I can remember places I want to visit. | Select a destination, save it, open Bucket List, and restart the app. | The destination appears in Bucket List and stays saved after restarting. | Pending | — |
| US-09 | As a signed-in user, I want to remove saved destinations so that I can keep my Bucket List updated. | Open Bucket List and remove a saved destination. | The destination is removed from Bucket List. | Pending | — |
| US-10 | As a signed-in user, I want to create and view my trips so that I can organize my travel plans. | Open Plan, create a trip, try an empty title and invalid dates, then enter valid information, save, and open the trip. | Invalid information is rejected. The valid trip appears in Plan and shows the correct details. | Pending | — |
| US-11 | As a signed-in user, I want to edit my trips so that I can update my travel plans. | Open an existing trip, edit its information, and save the changes. | The updated trip information is displayed. | Pending | — |
| US-12 | As a signed-in user, I want to add saved destinations to my trips so that I can organize the places I want to visit. | Open an existing trip and add a destination saved in Bucket List. | The selected destination appears in the trip details. | Pending | — |

## External User Testing

All three external testers will test the same 12 user stories on a real phone. Each tester should start signed out and use a separate test account. We should not explain how to complete the tasks and we should record any difficulties that the tester experience. 

### Free Exploration

Imagine you are planning your next vacation. Roovia is an app that helps you discover destinations, save your favorite places, and organize your trips.
Feel free to explore the app as you normally would. There is no right or wrong way to use it.

### Tasks for All Testers

Please complete the following tasks in any order you prefer. Use the app as you normally would.

- Discover a destination and learn more about it.
- Find a specific destination by its name.
- Find destinations that match your interests, such as beaches, cities or nature.
- Create an account.
- Save two destinations you would like to visit and find them again.
- Remove one of your saved destinations.
- Create a trip for your next vacation and review its details.
- Add a saved destination to your trip.
- Update your trip information.
- Change the appearance of the app to your preferred theme.
- Sign out of your account.
- Sign back into your account and find your saved information.

### Tester 1 — Results

- **Tester:** Nikole's Husband Nicholas
- **Observer:** Nikole
- **Date:** Thursday 12/3/2026 7:00pm
- **Device:** iPhone 18 Pro 

- **Free Exploration Observations:** All free observations were added below to the approperate test. Most were styling and duplication notes. 

| User Story | Result | Observations | Issues |
|---|---|---|---|
| US-01 | 🔴 Failed | Started on Explorer Tab, scrolled, and click on a destination and read from the destination details page. Noted that the button doesn’t work, clicked on the color change button a million times, "with" wording instead of "to", that there was alignment issues, and font doesn’t match. | 🟠 1. The color change mode is still at the bottom of the page. <br> 🟠 2. The Plan a Trip button is not functioning. <br> 🔵 3. The Plan a Trip button says "Plan a Trip with [destination]"- needs to be "Plan a trip to [destination]." <br> 🔵 4. Buttons don’t line up with the rest of the context. <br> 🔵 5. "All destinations" is standard font |
| US-02 | 🟢 Passed | Went back to Explorer Tab and started searching. Information updated correctly | No Issue |
| US-03 | 🔴 Failed | On Explorer Tab, clicked on Cities and still had the search in there from the prior task. Patagonia is not listed as a city so it didn’t show up. Asked me if Patagonia was a city too. Should it show in both? Couldn't find the button for filter for history, adventure or mountains. | 🟣 1. A location can be under multiple tags - It is not currently set up for multiple tags. <br> 🟠 2. There are tag for some locations that do not have easy click buttons (I thought we only had 3) |
| US-04 | 🔴 Failed | Went to Profile Tab, clicked on sign up button, had issue matching passwords but tried again and it worked. Error showed as expected. Once signed in he tried to edit the profile image. | 🟣 1. Profile Image is not editable. |
| US-05 | 🔴 Failed | Went to Explorer Tab, clicked on the heart. Clicked on the Bucket List Tab and saw them listed. Image was slow to load. Noted that the font was not the same as the other pages | 🟣 1. Images is slow to load. <br> 🔵 2. "Bucket List" and the subtitle is standard font |
| US-06 | 🟢 Passed | Was able to remove the save for a destination. Heart removed form the Explore and Bucket List Tabs | No Issue |
| US-07 | 🔴 Failed | Searched for where to create a trip, found it on the Plan tab. Created a trip with a name and for a date in the past. 12/1/26-12/31/26. selected a date more than 6 months ago to a few months from now. Suggested adding in a warning that the trip was an extended amount of time. Noted that the keep exploring button was partially hidden. | 🟠 1. Ability to create a trip in the past. <br> 🟠 2. Trips can go on indefinitely - add warning for more than 2 months <br> 🟠 3. The keep exploring button is partially hidden |
| US-08 | 🔴 Failed | On the create a trip page, didn’t like how you have to click the add button to have a destination save to the trip. All destination loaded not just the saved ones. Added all of the destinations just because he can. Noted that the App name was listed twice when logged in. | 🟠 1. When you select a destination it doesn’t auto save, you have to click the add button. <br> 🟠 2. Cannot search for a destination when creating or editing a trip. <br> 🟣 3. All destinations loaded instead of the bucket list ones. <br> 🟣 4. There is no limit to the amount of destinations that you can add even from different places around the world. <br> 🔵 5. "Roovia" is displayed twice when logged in. |
| US-09 | 🔴 Failed | On Plan tab, tried to edit the image. Clicked on the trip to edit it. Didn’t like how you had to click on the edit button to change it. (2 clicks, click on trip then click on edit). Asked why can I just edit it here. Tried multiple times.  | 🟣 1. Editing done on separate page. <br> 🟣 2. There is an image place holder for the Trip but it doesn’t load and you cannot edit. (default to the first destination image?)<br> 🟠 3. No delete button to delete a whole trip. <br> 🟠 4. When editing you have to click the back button twice to get back to the list of trips. |
| US-10 | 🟢 Passed | Went to Profile tab and click on the color mode toggle a million times. | No issue |
| US-11 | 🟢 Passed | On Profile tab and click on the sign out button. | No issue |
| US-12 | 🟢 Passed | Signed back in and was able to see the saved bucket List and the trips that were planned | No issue |

### Tester 2 — Results

- **Tester:** Jaqueline's Sister Carmen
- **Observer:** Jaqueline Navarro
- **Date:** 12/04/2026 8:00 am
- **Device:** Android Motorola G

- **Free Exploration Observations:**

| User Story | Result | Observations | Issues |
|---|---|---|---|
| US-01 | 🟢 Passed | Was able to explore destinations and view their details. Suggested adding more destinations, more detailed descriptions, additional pictures, and links with suggestions for things to do at each destination. | 🟣 1. Add more destinations.<br>🟣 2. Provide more detailed destination descriptions.<br>🟣 3. Include more pictures and links to suggested activities. |
| US-02 | 🟢 Passed | The search bar worked as expected. However, the keyboard did not disappear after manually typing a destination. | 🟠 1. The keyboard does not automatically dismiss after searching. |
| US-03 | 🟢 Passed | Completed the destination filtering task. | No issues reported. |
| US-04 | 🟢 Passed | Successfully completed the sign-up task. Wanted to see her password because she was not sure if she had typed it correctly. Also suggested adding email verification. | 🟠 1. No option to show or hide the password.<br>🟣 2. Add email verification. |
| US-05 | 🟢 Passed | Successfully completed the task of saving destinations. | No issues reported. |
| US-06 | 🟢 Passed | Successfully completed the task of removing saved destinations. | No issues reported. |
| US-07 | 🟢 Passed | Was able to create a trip. Suggested receiving notifications showing how many days are left before the trip. | 🟣 1. Add trip countdown notifications. |
| US-08 | 🔴 Failed | Expected destinations saved in the Bucket List to appear first when planning a trip. Forgot to click the Add button because she assumed that selecting a destination would automatically add it to the trip. She thought the Add button meant that she could continue adding more destinations. | 🟠 1. Display saved destinations first.<br>🟠 2. Automatically add destinations when selected or improve the Add button functionality. |
| US-09 | 🔴 Failed | Was able to complete the task but noticed that the cover image on the Trip Details screen was misaligned. Also noticed that there was no option to delete an entire trip. | 🔵 1. Trip Details cover image is misaligned.<br>🟠 2. No Delete Trip button. |
| US-10 | 🟢 Passed | Was able to switch between Light and Dark Mode. Preferred Light Mode because the information was easier to understand. Mentioned that most elements in Dark Mode looked too similar, making them difficult to distinguish. | 🔵 1. Improve the visual distinction between elements in Dark Mode. |
| US-11 | 🟢 Passed | Hesitated for a moment and tapped the settings icon displayed by Expo Go. However, she was able to sign out successfully.| No issues reported |
| US-12 | 🟢 Passed | Was able to sign back into her account without any issues.| No issues reported |

## User Feedback

The tester suggested several improvements that could make the app more useful when planning a trip:

- Add more destinations to explore.
- Provide more detailed descriptions and additional pictures of each destination.
- Include recommendations for restaurants, local attractions, and activities based on the destinations added to a trip.
- Include links to external services such as Yelp or Google Maps.
- Send notifications reminding users how many days are left before their trip.
- Improve Dark Mode to make different elements easier to distinguish.
- Make the process of adding destinations to a trip more intuitive.
- The tester briefly confused the Expo Go settings icon with an app control. This was related to the testing environment and not to Roovia's functionality.


### Tester 3 — Results

- **Tester:** Damaris (cousin)
- **Observer:** Liz
- **Date:** December 5th, 2026
- **Device:** iPhone 15 Simulator on computer

- **Free Exploration Observations:**

| User Story | Result | Observations | Issues |
|---|---|---|---|
| US-01 | 🟢 Passed | Scrolled through Explore, clicked on a destination, and read its information. While viewing the details, she clicked "Plan a Trip to" but changed her mind. When she clicked Back, it took her to the Plan tab instead of back to the destination details. | 🟠 1. Make the Back button return users to the destination details page if they decide not to plan a trip.<br>🟣 2. Add more destinations for users to explore. |
| US-02 | 🟢 Passed | Searched for Puerto Rico, but nothing came up because it isn't in our database. Then searched for Mexico, and Cancun appeared. She clicked on Cancun, read the information, and went back. She asked how she could find a city experience in Mexico instead of just a beach destination. | 🟣 1. Add more destinations with different types of experiences within the same country. |
| US-03 | 🟢 Passed | Clicked through all the available categories, and each one loaded the destinations and their information correctly. | No issues reported. |
| US-04 | 🟢 Passed | Went to the Profile tab and selected Sign In. Made a typo when entering her password confirmation and got an error saying the passwords didn't match. She liked that the message explained what was wrong. Fixed it and successfully created her account. | No issues reported. |
| US-05 | 🟢 Passed | Saved several destinations by clicking the heart icon then went to the Bucket List tab and found all her saved destinations. | No issues reported. |
| US-06 | 🟢 Passed | Went to Bucket List and looked for a way to remove a destination directly from the list but couldn't find one. She opened a destination and found the Remove button on its details page. Removed it and went back to Bucket List, and it no longer appeared. | 🟠 1. Add a remove button directly to the Bucket List page so users don't have to open each destination to remove it. |
| US-07 | 🟢 Passed | Went to the Plan tab, clicked Create a Trip, and filled out the information. Got an error saying she needed to add at least one destination. She was confused at first because she had already selected one, but then realized she also had to click Add. After that, she was able to create the trip. She suggested being able to leave dates empty if someone isn't sure when they want to travel. She also suggested having separate sections for activities, food places, and other plans instead of putting everything in Notes. | 🟣 1. Allow users to create trips without dates if they aren't sure when they want to travel yet.<br>🟣 2. Add separate sections for activities, food places, and other plans to keep everything more organized. |
| US-08 | 🟢 Passed | Opened a created trip, selected a destination, and remembered to click Add from her previous experience. Clicked Save Changes and saw the destination appear in the trip details. | No issues reported. |
| US-09 | 🟢 Passed | Opened a created trip, clicked Edit, and added some information. Clicked Save Changes and saw the updated information displayed in the trip. | No issues reported. |
| US-10 | 🟢 Passed | Looked through the tabs at first to find the theme setting, then found it in Profile. Didn't really like Dark Mode because she thought it was too green. Said a lighter color scheme like Light Mode would look better. She also suggested making button containers a different color from the background so they stand out more. | 🟠 1. Change the Dark Mode colors because the green tones were not very appealing.<br>🟠 2. Make button containers a different color from the background so they are easier to see. |
| US-11 | 🟢 Passed | Signed out of her account without any issues. | No issues reported. |
| US-12 | 🟢 Passed | Signed back into her account to see if it remembered her account. She was able to log in successfully. | No issues reported. |

## Notes
Damaris focused more on navigating through the app and didnt really pay attention to things like fonts or styling.