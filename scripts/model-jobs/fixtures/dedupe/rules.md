# When two rows are the same customer

Two rows are the same customer when either of these is true:

1. **Same email.** Compare emails after removing spaces at either end and ignoring upper and lower case. For addresses at gmail.com only, also ignore dots in the part before the @, and ignore a plus sign and everything after it in that part. So Anna.Berg+shop@gmail.com and annaberg@gmail.com are the same inbox. For every other domain, dots and plus signs matter.
2. **Same phone number and same last name.** Compare phone numbers after removing everything that is not a digit or a leading plus sign, then replacing a leading +46 or 0046 with 0. Compare last names ignoring upper and lower case and accents, so Åström and ASTROM match. A name is written either "First Last" or "Last, First".

An empty email never matches another email, and an empty phone number never matches another phone number.

Matches chain. If row A matches row B, and row B matches row C, then all three are one customer, even when A and C have nothing in common.

Nothing else makes two rows the same customer. The same name alone does not. The same phone number with different last names does not.
