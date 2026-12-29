import "dotenv/config";
import { PACKAGE_LIST } from "@/config/packages";
import { requireDb } from "./index";
import { packages } from "./schema";

async function seed() {
  const database = requireDb();

  for (const pkg of PACKAGE_LIST) {
    await database
      .insert(packages)
      .values({
        id: `pkg_${pkg.code}`,
        code: pkg.code,
        name: pkg.name,
        priceIdr: pkg.priceIdr,
        activePeriodMonths: pkg.activePeriodMonths,
        entitlements: pkg.entitlements,
      })
      .onConflictDoUpdate({
        target: packages.code,
        set: {
          name: pkg.name,
          priceIdr: pkg.priceIdr,
          activePeriodMonths: pkg.activePeriodMonths,
          entitlements: pkg.entitlements,
          updatedAt: new Date(),
        },
      });
  }

  console.log(`Seeded ${PACKAGE_LIST.length} packages (basic, premium, exclusive).`);
}

seed()
  .then(() => process.exit(0))
  .catch((error: unknown) => {
    console.error("Failed to seed database:", error);
    process.exit(1);
  });
