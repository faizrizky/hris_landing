"use client";

import type { ComponentConfig, Field, Fields } from "@puckeditor/core";

import { blockComponents } from "@/components/blocks/RenderBlocks";
import type { BlockContext } from "@/components/blocks/types";
import type { Page } from "@/types/cms";

import type { StudioFields } from "./fields";
import { meta, type AnyProps } from "./metadata";

type Block = Page["layout"][number];

const same = (values: string[]): [string, string, string][] => values.map((value) => [value, value, value]);

const TONES = same(["sky", "lavender", "cyan", "peach", "white"]);

/** Blok Sigi di editor visual; isian mengikuti skema `hris-cms/src/blocks/Sigi.ts`. */
export function sigiComponents(f: StudioFields): Record<string, ComponentConfig<AnyProps>> {
  const { text, textarea, plain, link, number, select, toggle, image, textList, buttons, list, L } = f;

  const section = (type: Block["blockType"], label: string, fields: Fields<AnyProps>): ComponentConfig<AnyProps> => ({
    label: `Sigi: ${label}`,
    fields,
    defaultProps: { header: { title: L("Section title", "Judul bagian") } },
    render: ({ puck, id, editMode: _editMode, ...props }) => {
      const Component = blockComponents[type] as unknown as React.ComponentType<{ block: Block; ctx: BlockContext }>;
      return <Component block={{ ...props, id, blockType: type } as unknown as Block} ctx={meta(puck).ctx} />;
    },
  });

  const header = (): Field => ({
    type: "object",
    label: L("Section heading", "Judul bagian"),
    objectFields: {
      eyebrow: text("Small label", "Label kecil"),
      title: textarea("Title", "Judul"),
      description: textarea("Description", "Deskripsi"),
    },
  });
  const rows = (en: string, id: string, fields: Fields<AnyProps>, summaryKey = "title") =>
    list(en, id, fields, summaryKey, {});
  const tone = () => select("Colour", "Warna", TONES);
  const anchor = () => plain("Anchor (for #links)", "Anchor (untuk tautan #)");
  const card = () => ({ title: text("Title", "Judul"), meta: text("Detail", "Keterangan"), badge: text("Label", "Label") });
  const step = () => ({
    label: text("Label", "Label"),
    title: text("Title", "Judul"),
    description: textarea("Description", "Deskripsi"),
  });

  return {
    sigiHero: section("sigiHero", "Hero", {
      variant: select("Variant", "Varian", same(["home", "ats", "hr", "mobile", "center"])),
      tone: tone(),
      eyebrow: text("Small label", "Label kecil"),
      titleLineOne: text("Title, line 1", "Judul, baris 1"),
      titleLineTwo: text("Title, line 2 (blue)", "Judul, baris 2 (biru)"),
      description: textarea("Description", "Deskripsi"),
      buttons: buttons(2),
      pills: textList("Benefit labels", "Label manfaat", 3),
      images: rows("Images", "Gambar", { image: image("Image", "Gambar"), label: text("Label", "Label") }, "label"),
      cards: rows("Cards", "Kartu", { title: text("Title", "Judul"), description: textarea("Description", "Deskripsi"), tone: tone() }),
    }),
    sigiCards: section("sigiCards", L("Cards", "Deretan kartu"), {
      variant: select("Variant", "Varian", same(["stats", "products", "services"])),
      tone: tone(),
      anchor: anchor(),
      header: header(),
      items: rows("Cards", "Kartu", {
        eyebrow: text("Small label", "Label kecil"),
        title: text("Title", "Judul"),
        description: textarea("Description", "Deskripsi"),
        note: text("Note / source", "Catatan / sumber"),
        linkLabel: text("Link text", "Teks tautan"),
        href: link("Link", "Link"),
        tone: tone(),
      }),
    }),
    sigiStory: section("sigiStory", L("Recruitment flow", "Alur rekrutmen"), {
      anchor: anchor(),
      header: header(),
      steps: rows("Steps (3)", "Tahap (3)", step()),
      buttons: buttons(1),
    }),
    sigiFlow: section("sigiFlow", L("HR flow and features", "Alur HR dan fitur"), {
      anchor: anchor(),
      header: header(),
      steps: rows("Steps (3)", "Tahap (3)", step()),
      note: text("Note", "Catatan"),
      rows: rows("Feature rows", "Baris fitur", {
        items: rows("Features", "Fitur", { title: text("Title", "Judul"), description: text("Detail", "Keterangan") }),
      }),
      buttons: buttons(1),
    }),
    sigiPhones: section("sigiPhones", L("Mobile app story", "Cerita aplikasi HP"), {
      anchor: anchor(),
      header: header(),
      items: rows("Stories", "Cerita", {
        eyebrow: text("Small label", "Label kecil"),
        title: text("Title", "Judul"),
        problem: textarea("Problem", "Masalah"),
        solution: textarea("Solution", "Solusi"),
        caseStudy: textarea("Case study", "Studi kasus"),
        image: image("App screen", "Layar aplikasi"),
        listTitle: text("List title", "Judul daftar"),
        list: rows("List", "Daftar", card()),
      }),
      buttons: buttons(1),
    }),
    sigiCases: section("sigiCases", L("Cases", "Kasus"), {
      anchor: anchor(),
      header: header(),
      tone: tone(),
      productLabel: plain("Product name", "Nama produk"),
      items: rows(
        "Cases",
        "Kasus",
        {
          audience: text("Audience", "Untuk siapa"),
          problemTitle: text("Problem title", "Judul masalah"),
          problem: textarea("Problem", "Masalah"),
          benefitTitle: text("Benefit title", "Judul manfaat"),
          benefit: textarea("Benefit", "Manfaat"),
          featureTitle: text("Feature title", "Judul fitur"),
          features: textList("Features", "Fitur", 6),
          visual: select("Visual", "Visual", same(["card", "phone", "tsunami", "redflags", "preset", "tier", "bgc", "queue"])),
          image: image("App screen (phone)", "Layar aplikasi (HP)"),
          cardTitle: text("Card title", "Judul kartu"),
          cardItems: rows("Card rows", "Baris kartu", card()),
        },
        "problemTitle",
      ),
    }),
    sigiPlans: section("sigiPlans", L("Price cards", "Kartu harga"), {
      anchor: anchor(),
      header: header(),
      plans: rows(
        "Plans",
        "Paket",
        {
          name: text("Name", "Nama"),
          badge: text("Badge", "Lencana"),
          price: text("Price", "Harga"),
          unit: text("Unit", "Satuan"),
          description: textarea("Description", "Deskripsi"),
          features: textList("Included", "Isi paket", 8),
          isHighlighted: toggle("Highlight", "Sorot"),
          ctaLabel: text("Button text", "Teks tombol"),
          ctaHref: link("Button link", "Link tombol"),
        },
        "name",
      ),
      footnote: textarea("Footnote", "Catatan bawah"),
      buttons: buttons(1),
    }),
    sigiEstimate: section("sigiEstimate", L("Cost estimate", "Simulasi biaya"), {
      anchor: anchor(),
      header: header(),
      plans: rows(
        "Plans",
        "Paket",
        {
          name: text("Name", "Nama"),
          monthlyPerEmployee: number("Price per employee per month", "Harga per karyawan per bulan"),
          description: textarea("Description", "Deskripsi"),
        },
        "name",
      ),
      buttons: buttons(1),
    }),
    sigiCompare: section("sigiCompare", L("Comparison table", "Tabel perbandingan"), {
      header: header(),
      columns: textList("Plan names", "Nama paket", 3),
      groups: rows("Groups", "Kelompok", {
        title: text("Title", "Judul"),
        rows: rows(
          "Rows (ya / tidak / text)",
          "Baris (ya / tidak / teks)",
          { feature: text("Feature", "Fitur"), first: plain("Plan 1", "Paket 1"), second: plain("Plan 2", "Paket 2"), third: plain("Plan 3", "Paket 3") },
          "feature",
        ),
      }),
    }),
    sigiCta: section("sigiCta", L("Closing call", "Ajakan penutup"), {
      eyebrow: text("Small label", "Label kecil"),
      header: header(),
      buttons: buttons(1),
      whatsappMessage: textarea("WhatsApp message", "Pesan WhatsApp"),
    }),
  };
}
