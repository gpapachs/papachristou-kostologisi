/** Τα usernames αποθηκεύονται ως ψεύτικα email, γιατί έτσι δουλεύει το Supabase Auth. */
export const USER_DOMAIN = 'staff.kratiseis.app'; // κοινοί χρήστες με τις Κρατήσεις
export const usernameToEmail = (u: string) => `${u.trim().toLowerCase()}@${USER_DOMAIN}`;
