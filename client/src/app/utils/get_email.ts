import api from "@api/api";

export function getEmail() {
  return [api.contact.email_username, "@", "gmail", ".", "com"].join("");
}
