import { createServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type Category = "prezhdi" | "makrame" | "gotovi" | "aksesoari";

export const CATEGORIES: { id: Category; name: string; description: string }[] = [
  { id: "prezhdi", name: "Прежди", description: "Памучна, плюшена, бебешка и текстилна прежда" },
  { id: "makrame", name: "Макраме", description: "Памучно и полиестерово макраме в красиви цветове" },
  { id: "gotovi", name: "Готови артикули", description: "Ръчно плетени чанти и други артикули" },
  { id: "aksesoari", name: "Аксесоари", description: "Куки, дръжки, основи и всичко за вашите проекти" },
];

export interface Product {
  id: string;
  name: string;
  category: Category;
  sub?: string;
  price: number;
  oldPrice?: number;
  image: string;
  gallery?: string[];
  description?: string;
  details: string[];
  badge?: "Ново" | "Хит" | "Промоция";
  familyKey?: string;
  familyName?: string;
  variantLabel?: string;
}

export function getProductFamilyKey(product: Pick<Product, "familyKey">): string | undefined {
  return product.familyKey;
}

export function getProductFamilyName(product: Pick<Product, "familyName" | "name">): string {
  return product.familyName ?? product.name;
}

export function getProductVariantLabel(product: Pick<Product, "variantLabel" | "name">): string {
  return product.variantLabel ?? product.name;
}

type ProductRow = Database["public"]["Tables"]["products"]["Row"];
type ProductVariantRow = Database["public"]["Tables"]["product_variants"]["Row"];
type ProductWithVariantsRow = ProductRow & { product_variants: ProductVariantRow[] };

const IMAGE_URLS: Record<string, string> = {
  pamuchnaRozova: "/products/pamuchna-rozova.jpg",
  plushenaSinya: "/products/plushena-sinya.jpg",
  macrameLavandula: "/products/macrame-lavandula.jpg",
  macrameboho2005: "/products/macrame-boho/macrame-boho-2005.jpg",
  macrameboho2014: "/products/macrame-boho/macrame-boho-2014.jpg",
  macrameboho2047: "/products/macrame-boho/macrame-boho-2047.jpg",
  macrameboho2113: "/products/macrame-boho/macrame-boho-2113.jpg",
  macrameboho2139: "/products/macrame-boho/macrame-boho-2139.jpg",
  macrameboho2160: "/products/macrame-boho/macrame-boho-2160.jpg",
  rosegarden301: "/products/rosegarden/rosegarden-301.jpg",
  rosegarden302: "/products/rosegarden/rosegarden-302.jpg",
  rosegarden307: "/products/rosegarden/rosegarden-307.jpg",
  rosegarden310: "/products/rosegarden/rosegarden-310.jpg",
  rosegarden311: "/products/rosegarden/rosegarden-311.jpg",
  rosegarden312: "/products/rosegarden/rosegarden-312.jpg",
  rosegarden313: "/products/rosegarden/rosegarden-313.jpg",
  rosegarden316: "/products/rosegarden/rosegarden-316.jpg",
  rosegarden317: "/products/rosegarden/rosegarden-317.jpg",
  rosegarden318: "/products/rosegarden/rosegarden-318.jpg",
  rosegarden323: "/products/rosegarden/rosegarden-323.jpg",
  rosegarden326: "/products/rosegarden/rosegarden-326.jpg",
  macrameXL137: "/products/macrame-XL/macrame-XL-137.jpg",
  macrameXL149: "/products/macrame-XL/macrame-XL-149.jpg",
  macrameXL151: "/products/macrame-XL/macrame-XL-151.jpg",
  macrameXL154: "/products/macrame-XL/macrame-XL-154.jpg",
  macrameXL155: "/products/macrame-XL/macrame-XL-155.jpg",
  macrameXL156: "/products/macrame-XL/macrame-XL-156.jpg",
  macrameXL164: "/products/macrame-XL/macrame-XL-164.jpg",
  macrameXL166: "/products/macrame-XL/macrame-XL-166.jpg",
  macrameXL172: "/products/macrame-XL/macrame-XL-172.jpg",
  chantaPayeti: "/products/chanta-payeti.png",
  chantaPayeti2: "/products/chanta-payeti-2.png",
  chantaSini: "/products/chanta-sini.png",
  chantaSini2: "/products/chanta-sini-2.png",
  chantaCherna: "/products/chanta-cherna.png",
  chantaCherna2: "/products/chanta-cherna-2.jpg",
  chantaSharenoKare: "/products/chanta-shareno-kare.png",
  kuki: "/products/kuki.jpg",
  bebeMenta: "/products/bebe-menta.jpg",
  gazzalBabyCotton: "/products/gazzal-baby-cotton.jpg",
  tekstilnaKoral: "/products/tekstilna-koral.jpg",
  drazhki: "/products/drazhki.jpg",
  genesis2001: "/products/genesis/genesis-2001.jpg",
  genesis2007: "/products/genesis/genesis-2007.jpg",
  genesis2012: "/products/genesis/genesis-2012.jpg",
  genesis2013: "/products/genesis/genesis-2013.jpg",
  genesis2015: "/products/genesis/genesis-2015.jpg",
  genesis2018: "/products/genesis/genesis-2018.jpg",
  genesis2026: "/products/genesis/genesis-2026.jpg",
  genesis2032: "/products/genesis/genesis-2032.jpg",
  genesis2051: "/products/genesis/genesis-2051.jpg",
  genesis2055: "/products/genesis/genesis-2055.jpg",
  genesis2058: "/products/genesis/genesis-2058.jpg",
  genesis2071: "/products/genesis/genesis-2071.jpg",
  genesis2079: "/products/genesis/genesis-2079.jpg",
  genesis2115: "/products/genesis/genesis-2115.jpg",
  genesis2131: "/products/genesis/genesis-2131.jpg",
  genesis2134: "/products/genesis/genesis-2134.jpg",
  genesis2137: "/products/genesis/genesis-2137.jpg",
  genesis2159: "/products/genesis/genesis-2159.jpg",
  genesis2178: "/products/genesis/genesis-2178.jpg",
  genesis2214: "/products/genesis/genesis-2214.jpg",
  genesis3000: "/products/genesis/genesis-3000.jpg",
  genesis3001: "/products/genesis/genesis-3001.jpg",
  genesis30021: "/products/genesis/genesis-3002-1.jpg",
  genesis3003: "/products/genesis/genesis-3003.jpg",
  delight1002: "/products/delight/delight-1002.jpg",
  delight1003: "/products/delight/delight-1003.jpg",
  delight1004: "/products/delight/delight-1004.jpg",
  delight1005: "/products/delight/delight-1005.jpg",
  delight1006: "/products/delight/delight-1006.jpg",
  delight1007: "/products/delight/delight-1007.jpg",
  delight1008: "/products/delight/delight-1008.jpg",
  delight1009: "/products/delight/delight-1009.jpg",
  delight1010: "/products/delight/delight-1010.jpg",
  delight1011: "/products/delight/delight-1011.jpg",
  delight1012: "/products/delight/delight-1012.jpg",
  delight1013: "/products/delight/delight-1013.jpg",
  delight1014: "/products/delight/delight-1014.jpg",
  delight1015: "/products/delight/delight-1015.jpg",
  delight1016: "/products/delight/delight-1016.jpg",
  delight1017: "/products/delight/delight-1017.jpg",
  delight1018: "/products/delight/delight-1018.jpg",
  delight1019: "/products/delight/delight-1019.jpg",
  delight1020: "/products/delight/delight-1020.jpg",
  delight2021: "/products/delight/delight-2021.jpg",
  delight2046: "/products/delight/delight-2046.jpg",
  delight2073: "/products/delight/delight-2073.jpg",
  delight2116: "/products/delight/delight-2116.jpg",
  cottonpassion031: "/products/cotton-passion/cotton-passion-031.jpg",
  cottonpassion053: "/products/cotton-passion/cotton-passion-053.jpg",
  cottonpassion0121: "/products/cotton-passion/cotton-passion-0121.jpg",
  cottonpassion0187: "/products/cotton-passion/cotton-passion-0187.jpg",
  cottonpassion0199: "/products/cotton-passion/cotton-passion-0199.jpg",
  cottonpassion0201: "/products/cotton-passion/cotton-passion-0201.jpg",
  cottonpassion0202: "/products/cotton-passion/cotton-passion-0202.jpg",
  cottonpassion0203: "/products/cotton-passion/cotton-passion-0203.jpg",
  cottonpassion0221: "/products/cotton-passion/cotton-passion-0221.jpg",
  cottonpassion0222: "/products/cotton-passion/cotton-passion-0222.jpg",
  cottonpassion0224: "/products/cotton-passion/cotton-passion-0224.jpg",
  cottonpassion0235: "/products/cotton-passion/cotton-passion-0235.jpg",
  cottonpassion0236: "/products/cotton-passion/cotton-passion-0236.jpg",
  cottonpassion0243: "/products/cotton-passion/cotton-passion-0243.jpg",
  cottonpassion0253: "/products/cotton-passion/cotton-passion-0253.jpg",
  cottonpassion0261: "/products/cotton-passion/cotton-passion-0261.jpg",
  cottonpassion0285: "/products/cotton-passion/cotton-passion-0285.jpg",
  cottonpassion0292: "/products/cotton-passion/cotton-passion-0292.jpg",
  cottonpassion2011: "/products/cotton-passion/cotton-passion-2011.jpg",
  cottonpassion2027: "/products/cotton-passion/cotton-passion-2027.jpg",
  cottonpassion2028: "/products/cotton-passion/cotton-passion-2028.jpg",
  cottonpassion2043: "/products/cotton-passion/cotton-passion-2043.jpg",
  cottonpassion2047: "/products/cotton-passion/cotton-passion-2047.jpg",
  cottonpassion2053: "/products/cotton-passion/cotton-passion-2053.jpg",
  cottonpassion2095: "/products/cotton-passion/cotton-passion-2095.jpg",
  cottonpassion2124: "/products/cotton-passion/cotton-passion-2124.jpg",
  cottonpassion2169: "/products/cotton-passion/cotton-passion-2169.jpg",
  cottonpassion2198: "/products/cotton-passion/cotton-passion-2198.jpg",
  cottonpassion2210: "/products/cotton-passion/cotton-passion-2210.jpg",
  cottonpassion2213: "/products/cotton-passion/cotton-passion-2213.jpg",
  harmony080: "/products/harmony/harmony-080.jpg",
  harmony0218: "/products/harmony/harmony-0218.jpg",
  harmony0231: "/products/harmony/harmony-0231.jpg",
  harmony0301: "/products/harmony/harmony-0301.jpg",
  harmony0302: "/products/harmony/harmony-0302.jpg",
  harmony0313: "/products/harmony/harmony-0313.jpg",
  harmony0321: "/products/harmony/harmony-0321.jpg",
  harmony0323: "/products/harmony/harmony-0323.jpg",
  harmony0331: "/products/harmony/harmony-0331.jpg",
  harmony0333: "/products/harmony/harmony-0333.jpg",
  harmony0342: "/products/harmony/harmony-0342.jpg",
  harmony0351: "/products/harmony/harmony-0351.jpg",
  harmony0354: "/products/harmony/harmony-0354.jpg",
  harmony0362: "/products/harmony/harmony-0362.jpg",
  harmony0363: "/products/harmony/harmony-0363.jpg",
  harmony0382: "/products/harmony/harmony-0382.jpg",
  harmony0469: "/products/harmony/harmony-0469.jpg",
  harmony1126: "/products/harmony/harmony-1126.jpg",
  harmony2007: "/products/harmony/harmony-2007.jpg",
  simplywool29: "/products/simplywool/simplywool-29.jpg",
  simplywool152: "/products/simplywool/simplywool-152.jpg",
  simplywool2003: "/products/simplywool/simplywool-2003.jpg",
  simplywool2017: "/products/simplywool/simplywool-2017.jpg",
  simplywool2027: "/products/simplywool/simplywool-2027.jpg",
  simplywool2028: "/products/simplywool/simplywool-2028.jpg",
  simplywool2120: "/products/simplywool/simplywool-2120.jpg",
  simplywool2154: "/products/simplywool/simplywool-2154.jpg",
  simplywool2165: "/products/simplywool/simplywool-2165.jpg",
  simplywool2193: "/products/simplywool/simplywool-2193.jpg",
  begonia0154: "/products/begonia/begonia-0154.jpg",
  begonia0319: "/products/begonia/begonia-0319.jpg",
  begonia0326: "/products/begonia/begonia-0326.jpg",
  begonia4105: "/products/begonia/begonia-4105.jpg",
  begonia4920: "/products/begonia/begonia-4920.jpg",
  begonia4940: "/products/begonia/begonia-4940.jpg",
  begonia5049: "/products/begonia/begonia-5049.jpg",
  begonia5303: "/products/begonia/begonia-5303.jpg",
  begonia5352: "/products/begonia/begonia-5352.jpg",
  begonia6194: "/products/begonia/begonia-6194.jpg",
  begonia6282: "/products/begonia/begonia-6282.jpg",
  begonia6309: "/products/begonia/begonia-6309.jpg",
  begonia6332: "/products/begonia/begonia-6332.jpg",
  begonia6340: "/products/begonia/begonia-6340.jpg",
  begonia6358: "/products/begonia/begonia-6358.jpg",
  cottonclub7300: "/products/cotton-club/cottonclub-7300.jpg",
  cottonclub7301: "/products/cotton-club/cottonclub-7301.jpg",
  cottonclub7304: "/products/cotton-club/cottonclub-7304.jpg",
  cottonclub7305: "/products/cotton-club/cottonclub-7305.jpg",
  cottonclub7308: "/products/cotton-club/cottonclub-7308.jpg",
  cottonclub7309: "/products/cotton-club/cottonclub-7309.jpg",
  cottonclub7310: "/products/cotton-club/cottonclub-7310.jpg",
  cottonclub7312: "/products/cotton-club/cottonclub-7312.jpg",
  cottonclub7313: "/products/cotton-club/cottonclub-7313.jpg",
  cottonclub7315: "/products/cotton-club/cottonclub-7315.jpg",
  cottonclub7317: "/products/cotton-club/cottonclub-7317.jpg",
  cottonclub7334: "/products/cotton-club/cottonclub-7334.jpg",
  cottonclub7335: "/products/cotton-club/cottonclub-7335.jpg",
  cottonclub7337: "/products/cotton-club/cottonclub-7337.jpg",
  cottonclub7340: "/products/cotton-club/cottonclub-7340.jpg",
  cottonclub7341: "/products/cotton-club/cottonclub-7341.jpg",
  cottonclub7345: "/products/cotton-club/cottonclub-7345.jpg",
  cottonclub7347: "/products/cotton-club/cottonclub-7347.jpg",
  cottonclub7356: "/products/cotton-club/cottonclub-7356.jpg",
  cottonclub7357: "/products/cotton-club/cottonclub-7357.jpg",
  cottonclub7358: "/products/cotton-club/cottonclub-7358.jpg",
  cottonclub7359: "/products/cotton-club/cottonclub-7359.jpg",
  cottoneight160: "/products/cotton-eight/cotton-eight-160.jpg",
  cottoneight180: "/products/cotton-eight/cotton-eight-180.jpg",
  cottoneight1010: "/products/cotton-eight/cotton-eight-1010.jpg",
  cottoneight1030: "/products/cotton-eight/cotton-eight-1030.jpg",
  cottoneight1040: "/products/cotton-eight/cotton-eight-1040.jpg",
  cottoneight1050: "/products/cotton-eight/cotton-eight-1050.jpg",
  cottoneight1060: "/products/cotton-eight/cotton-eight-1060.jpg",
  cottoneight1070: "/products/cotton-eight/cotton-eight-1070.jpg",
  cottoneight1080: "/products/cotton-eight/cotton-eight-1080.jpg",
  cottoneight1090: "/products/cotton-eight/cotton-eight-1090.jpg",
  cottoneight1120: "/products/cotton-eight/cotton-eight-1120.jpg",
  cottoneight1130: "/products/cotton-eight/cotton-eight-1130.jpg",
  cottoneight1140: "/products/cotton-eight/cotton-eight-1140.jpg",
  cottoneight1150: "/products/cotton-eight/cotton-eight-1150.jpg",
  cottoneight1160: "/products/cotton-eight/cotton-eight-1160.jpg",
  cottoneight1170: "/products/cotton-eight/cotton-eight-1170.jpg",
  cottoneight1180: "/products/cotton-eight/cotton-eight-1180.jpg",
  cottoneight1190: "/products/cotton-eight/cotton-eight-1190.jpg",
  cottoneight1200: "/products/cotton-eight/cotton-eight-1200.jpg",
  cottoneight1210: "/products/cotton-eight/cotton-eight-1210.jpg",
  cottoneight1220: "/products/cotton-eight/cotton-eight-1220.jpg",
  cottoneight1230: "/products/cotton-eight/cotton-eight-1230.jpg",
  cottoneight1240: "/products/cotton-eight/cotton-eight-1240.jpg",
  cottoneight1250: "/products/cotton-eight/cotton-eight-1250.jpg",
  cottoneight1260: "/products/cotton-eight/cotton-eight-1260.jpg",
  cottoneight1270: "/products/cotton-eight/cotton-eight-1270.jpg",
  cottoneight1280: "/products/cotton-eight/cotton-eight-1280.jpg",
  cottoneight1290: "/products/cotton-eight/cotton-eight-1290.jpg",
  cottoneight1300: "/products/cotton-eight/cotton-eight-1300.jpg",
  cottoneight1310: "/products/cotton-eight/cotton-eight-1310.jpg",
  cottonqueen010:   "/products/cotton-queen/cotton-queen-010.jpg",
  cottonqueen0014:  "/products/cotton-queen/cotton-queen-0014.jpg",
  cottonqueen0017:  "/products/cotton-queen/cotton-queen-0017.jpg",
  cottonqueen072:   "/products/cotton-queen/cotton-queen-072.jpg",
  cottonqueen085:   "/products/cotton-queen/cotton-queen-085.jpg",
  cottonqueen0100:  "/products/cotton-queen/cotton-queen-0100.jpg",
  cottonqueen0101:  "/products/cotton-queen/cotton-queen-0101.jpg",
  cottonqueen0102:  "/products/cotton-queen/cotton-queen-0102.jpg",
  cottonqueen0103:  "/products/cotton-queen/cotton-queen-0103.jpg",
  cottonqueen0114:  "/products/cotton-queen/cotton-queen-0114.jpg",
  cottonqueen0124:  "/products/cotton-queen/cotton-queen-0124.jpg",
  cottonqueen0126:  "/products/cotton-queen/cotton-queen-0126.jpg",
  cottonqueen0132:  "/products/cotton-queen/cotton-queen-0132.jpg",
  cottonqueen0134:  "/products/cotton-queen/cotton-queen-0134.jpg",
  cottonqueen0144:  "/products/cotton-queen/cotton-queen-0144.jpg",
  cottonqueen0152:  "/products/cotton-queen/cotton-queen-0152.jpg",
  cottonqueen0156:  "/products/cotton-queen/cotton-queen-0156.jpg",
  cottonqueen0162:  "/products/cotton-queen/cotton-queen-0162.jpg",
  cottonqueen0171:  "/products/cotton-queen/cotton-queen-0171.jpg",
  cottonqueen0175:  "/products/cotton-queen/cotton-queen-0175.jpg",
  cottonqueen0183:  "/products/cotton-queen/cotton-queen-0183.jpg",
  cottonqueen0190:  "/products/cotton-queen/cotton-queen-0190.jpg",
  cottonqueen0193:  "/products/cotton-queen/cotton-queen-0193.jpg",
  cottonqueen0227:  "/products/cotton-queen/cotton-queen-0227.jpg",
  cottonqueen0193:  "/products/cotton-queen/cotton-queen-0193.jpg",
  cottonqueen0227:  "/products/cotton-queen/cotton-queen-0227.jpg",
  cottonqueen01520: "/products/cotton-queen/cotton-queen-01520.jpg",
  cottonqueen2020:  "/products/cotton-queen/cotton-queen-2020.jpg",
  cottonqueen2032:  "/products/cotton-queen/cotton-queen-2032.jpg",
  cottonqueen2041:  "/products/cotton-queen/cotton-queen-2041.jpg",
  cottonqueen2045:  "/products/cotton-queen/cotton-queen-2045.jpg",
  cottonqueen2072:  "/products/cotton-queen/cotton-queen-2072.jpg",
  cottonqueen2073:  "/products/cotton-queen/cotton-queen-2073.jpg",
  cottonqueen2082:  "/products/cotton-queen/cotton-queen-2082.jpg",
  cottonqueen2109:  "/products/cotton-queen/cotton-queen-2109.jpg",
  cottonqueen2141:  "/products/cotton-queen/cotton-queen-2141.jpg",
  cottonqueen2145:  "/products/cotton-queen/cotton-queen-2145.jpg",
};

function resolveImage(imageKey: string): string {
  return IMAGE_URLS[imageKey] ?? imageKey;
}

function toProduct(row: ProductRow, variant?: ProductVariantRow): Product {
  return {
    id: variant?.id ?? row.id,
    name: variant?.name ?? row.name,
    category: row.category as Category,
    ...(row.subcategory ? { sub: row.subcategory } : {}),
    price: row.price,
    ...(row.old_price !== null ? { oldPrice: row.old_price } : {}),
    image: resolveImage(variant?.image_key ?? row.image_key),
    ...(row.gallery_keys.length > 0
      ? { gallery: row.gallery_keys.map(resolveImage) }
      : {}),
    ...(row.description ? { description: row.description } : {}),
    details: row.details,
    ...(row.badge ? { badge: row.badge as Product["badge"] } : {}),
    ...(variant
      ? { familyKey: row.id, familyName: row.name, variantLabel: variant.name }
      : {}),
  };
}

function toProducts(row: ProductWithVariantsRow): Product[] {
  const variants = row.product_variants.filter((variant) => variant.is_active);
  return variants.length > 0 ? variants.map((variant) => toProduct(row, variant)) : [toProduct(row)];
}

export const getProducts = createServerFn({ method: "GET" }).handler(async () => {
  const [{ data, error }, { data: variants, error: variantsError }] = await Promise.all([
    supabase
      .from("products")
      .select("*")
      .eq("is_active", true)
      .order("sort_order")
      .order("name"),
    supabase
      .from("product_variants")
      .select("id, product_id, name, image_key, is_active")
      .eq("is_active", true),
  ]);

  if (error) throw new Error(`Could not load products: ${error.message}`);
  if (variantsError) throw new Error(`Could not load product variants: ${variantsError.message}`);

  const variantsByProduct = new Map<string, ProductVariantRow[]>();
  for (const variant of variants ?? []) {
    const productVariants = variantsByProduct.get(variant.product_id) ?? [];
    productVariants.push(variant);
    variantsByProduct.set(variant.product_id, productVariants);
  }

  return data.flatMap((row) =>
    toProducts({ ...row, product_variants: variantsByProduct.get(row.id) ?? [] }),
  );
});

export const getProductById = createServerFn({ method: "GET" })
  .validator((id: string) => id)
  .handler(async ({ data: id }) => {
    const products = await getProducts();
    return products.find((product) => product.id === id);
  });

export function formatPrice(priceEur: number): string {
  return `${priceEur.toFixed(2).replace(".", ",")} €`;
}
