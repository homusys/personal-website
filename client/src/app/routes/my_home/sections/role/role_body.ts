export function roleBodyBuilder(role: string, company: string, body: string) {
  return body.replaceAll("[role]", role).replaceAll("[company]", company);
}
