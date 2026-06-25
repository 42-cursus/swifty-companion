# Swifty Companion

## What to Turn In

- **Turn-in directory:** use the directory name required by your school/repository rules
- **Files to turn in:** the full mobile project and all necessary files
- **Evaluation note:** only the work inside your repository will be evaluated

## Requirements Summary

**Auth and API:**

- Use the latest available version of the 42 API
- You must use intra oauth2
- Do not create a token for each query
- Credentials, API keys, and env variables must be saved locally in a `.env` file and ignored by git — publicly stored credentials lead directly to failure of the project
- It may be necessary to refrain from disclosing certain information due to privacy/compliance concerns

**Views and navigation:**

- App must have at least 2 views
- The second view must display the login information, if the login exists
- App must allow navigating back to the first view

**User profile (displayed on the second view):**

- Display at least 4 user details — the subject lists: login, email, mobile, level, location, wallet, evaluations
- Display the profile picture
- Display the user's skills with level and percentage
- Display the projects the user has completed, including failed ones

**Errors:**

- Handle all cases of errors
- The subject explicitly mentions: login not found, network error

**Layout:**

- Use a flexible or modern layout technique (the subject gives layout constraints as an example)
- The interface must display correctly on different screen sizes and mobile platforms

**Bonus:**

- Recreate the token at expiration date — if the token expires, the application must refresh it and still work properly in any case
- Bonus is assessed only if the mandatory part is PERFECT and fully working without any malfunctions
- If all mandatory requirements are not fulfilled, the bonus will not be evaluated

## Common Pitfalls

- Forgetting that the **second view** must display the login information, if the login exists
- Handling only the happy path and missing login not found or network errors
- Displaying fewer than 4 user details
- Forgetting the profile picture
- Displaying skills without both level and percentage
- Displaying projects but omitting failed ones
- Layout not adapting to different screen sizes and mobile platforms
- Creating a new token for each query instead of reusing one
- Not using intra oauth2
- Storing credentials publicly instead of a local `.env` ignored by git
- Starting the bonus before the mandatory part is fully complete and working without malfunctions

## Validation Checklist

- [ ] At least 2 views.
- [ ] Second view shows login information if the login exists.
- [ ] Back navigation to the first view works.
- [ ] Login not found is handled.
- [ ] Network error is handled.
- [ ] Profile picture is displayed.
- [ ] At least 4 user details are displayed.
- [ ] Skills show level and percentage.
- [ ] Projects include failed ones.
- [ ] Layout works on multiple screen sizes.
- [ ] OAuth2/intra auth is used.
- [ ] Token is not recreated for each query.
- [ ] Secrets are kept in `.env` and ignored by git.
- [ ] Bonus refresh flow works only if mandatory is already perfect.
