const singletons = [
  ["siteSettings", "Pengaturan Situs"], ["homePage", "Homepage"], ["pageHeadings", "Judul Halaman"],
  ["aboutPage", "Halaman Tentang"], ["servicesPage", "Alur Kerja"], ["packageNotes", "Catatan Paket"],
];
export const singletonTypes = new Set(singletons.map(([id]) => id));

export const structure = (S) =>
  S.list().title("Konten").items([
    ...singletons.map(([id, title]) => S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id))),
    S.divider(),
    ...S.documentTypeListItems().filter((li) => !singletonTypes.has(li.getId())),
  ]);
