import { PACKAGE_DEFINITIONS } from "@/config/packages";
import type { PackageCode, PackageEntitlements } from "@/types/domain";

export function getPackageEntitlements(
  packageCode: PackageCode,
): PackageEntitlements {
  return PACKAGE_DEFINITIONS[packageCode].entitlements;
}

export function isTemplateTierAllowed(
  packageCode: PackageCode,
  templateTier: PackageCode,
): boolean {
  return getPackageEntitlements(packageCode).allowedTemplateTiers.includes(
    templateTier,
  );
}
