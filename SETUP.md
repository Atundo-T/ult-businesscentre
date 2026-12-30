# Secure setup (do these in order, outside business hours)

1. **Back up:** Firebase console > Realtime Database > Data > menu > Export JSON. Copy your current Rules too.
2. **Turn on sign-in:** Authentication > Sign-in method > enable Email/Password.
3. **Create accounts:** Authentication > Users > Add user, one per person, with a new strong password. Copy each User UID.
4. **Add profiles:** in Realtime Database > Data, add `users`, then one child per UID:

       users/<UID>/name  = "Vickie"
       users/<UID>/role  = "Staff"

   Use the exact names already on past sales (Vickie, Presbury, Winnie, T.J, Tedd). Only Tedd gets role `CEO`.
5. **Block self sign-up:** Authentication > Settings > User actions > untick "Enable create (sign-up)".
6. **Upload** gassalesportal.html, gas-styles.css and gas-app.js into the same folder on your site.
   Do NOT upload cost-prices.json, database.rules.json or this file.
7. **Cost prices:** in Database > Data, add an empty child `costPrices` (or open its URL path in the console) and use Import JSON **on that node only** with cost-prices.json. Importing at the root overwrites everything. You can instead type them in the CEO cost price editor.
8. **Publish rules:** paste database.rules.json into Realtime Database > Rules > Publish. These replace all existing rules, so if other pages use this database, add their paths first.
9. **Test:** as staff, make a sale, a debit sale and pay it off. As CEO, add stock and delete a sale. Signed out, nothing should load.
