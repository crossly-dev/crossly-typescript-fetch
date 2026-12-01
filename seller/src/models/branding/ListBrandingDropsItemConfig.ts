import { exists, mapValues } from '../../runtime.ts';
import {
  ListBrandingDropsItemConfigAccess,
  ListBrandingDropsItemConfigAccessFromJSON,
  ListBrandingDropsItemConfigAccessFromJSONTyped,
  ListBrandingDropsItemConfigAccessToJSON,
} from './ListBrandingDropsItemConfigAccess.ts';
import {
  ListBrandingDropsItemConfigAfter,
  ListBrandingDropsItemConfigAfterFromJSON,
  ListBrandingDropsItemConfigAfterFromJSONTyped,
  ListBrandingDropsItemConfigAfterToJSON,
} from './ListBrandingDropsItemConfigAfter.ts';
import {
  ListBrandingDropsItemConfigFormat,
  ListBrandingDropsItemConfigFormatFromJSON,
  ListBrandingDropsItemConfigFormatFromJSONTyped,
  ListBrandingDropsItemConfigFormatToJSON,
} from './ListBrandingDropsItemConfigFormat.ts';
import {
  ListBrandingDropsItemConfigFulfilment,
  ListBrandingDropsItemConfigFulfilmentFromJSON,
  ListBrandingDropsItemConfigFulfilmentFromJSONTyped,
  ListBrandingDropsItemConfigFulfilmentToJSON,
} from './ListBrandingDropsItemConfigFulfilment.ts';
import {
  ListBrandingDropsItemConfigLimits,
  ListBrandingDropsItemConfigLimitsFromJSON,
  ListBrandingDropsItemConfigLimitsFromJSONTyped,
  ListBrandingDropsItemConfigLimitsToJSON,
} from './ListBrandingDropsItemConfigLimits.ts';
import {
  ListBrandingDropsItemConfigPricing,
  ListBrandingDropsItemConfigPricingFromJSON,
  ListBrandingDropsItemConfigPricingFromJSONTyped,
  ListBrandingDropsItemConfigPricingToJSON,
} from './ListBrandingDropsItemConfigPricing.ts';
import {
  ListBrandingDropsItemConfigPromotion,
  ListBrandingDropsItemConfigPromotionFromJSON,
  ListBrandingDropsItemConfigPromotionFromJSONTyped,
  ListBrandingDropsItemConfigPromotionToJSON,
} from './ListBrandingDropsItemConfigPromotion.ts';
import {
  ListBrandingDropsItemConfigRelease,
  ListBrandingDropsItemConfigReleaseFromJSON,
  ListBrandingDropsItemConfigReleaseFromJSONTyped,
  ListBrandingDropsItemConfigReleaseToJSON,
} from './ListBrandingDropsItemConfigRelease.ts';
import {
  ListBrandingDropsItemConfigSchedule,
  ListBrandingDropsItemConfigScheduleFromJSON,
  ListBrandingDropsItemConfigScheduleFromJSONTyped,
  ListBrandingDropsItemConfigScheduleToJSON,
} from './ListBrandingDropsItemConfigSchedule.ts';
import {
  ListBrandingDropsItemConfigWhat,
  ListBrandingDropsItemConfigWhatFromJSON,
  ListBrandingDropsItemConfigWhatFromJSONTyped,
  ListBrandingDropsItemConfigWhatToJSON,
} from './ListBrandingDropsItemConfigWhat.ts';
import {
  ListBrandingDropsItemConfigWhere,
  ListBrandingDropsItemConfigWhereFromJSON,
  ListBrandingDropsItemConfigWhereFromJSONTyped,
  ListBrandingDropsItemConfigWhereToJSON,
} from './ListBrandingDropsItemConfigWhere.ts';
import {
  ListBrandingDropsItemConfigWorld,
  ListBrandingDropsItemConfigWorldFromJSON,
  ListBrandingDropsItemConfigWorldFromJSONTyped,
  ListBrandingDropsItemConfigWorldToJSON,
} from './ListBrandingDropsItemConfigWorld.ts';

export interface ListBrandingDropsItemConfig {
  what: ListBrandingDropsItemConfigWhat;
  where: ListBrandingDropsItemConfigWhere;
  format: ListBrandingDropsItemConfigFormat;
  access: ListBrandingDropsItemConfigAccess;
  limits: ListBrandingDropsItemConfigLimits;
  pricing: ListBrandingDropsItemConfigPricing;
  schedule: ListBrandingDropsItemConfigSchedule;
  promotion: ListBrandingDropsItemConfigPromotion;
  fulfilment: ListBrandingDropsItemConfigFulfilment;
  after: ListBrandingDropsItemConfigAfter;
  release: ListBrandingDropsItemConfigRelease;
  world?: ListBrandingDropsItemConfigWorld | null;
}

export function ListBrandingDropsItemConfigFromJSON(json: any): ListBrandingDropsItemConfig {
  return ListBrandingDropsItemConfigFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'what': ListBrandingDropsItemConfigWhatFromJSON(json['what']),
    'where': ListBrandingDropsItemConfigWhereFromJSON(json['where']),
    'format': ListBrandingDropsItemConfigFormatFromJSON(json['format']),
    'access': ListBrandingDropsItemConfigAccessFromJSON(json['access']),
    'limits': ListBrandingDropsItemConfigLimitsFromJSON(json['limits']),
    'pricing': ListBrandingDropsItemConfigPricingFromJSON(json['pricing']),
    'schedule': ListBrandingDropsItemConfigScheduleFromJSON(json['schedule']),
    'promotion': ListBrandingDropsItemConfigPromotionFromJSON(json['promotion']),
    'fulfilment': ListBrandingDropsItemConfigFulfilmentFromJSON(json['fulfilment']),
    'after': ListBrandingDropsItemConfigAfterFromJSON(json['after']),
    'release': ListBrandingDropsItemConfigReleaseFromJSON(json['release']),
    'world': !exists(json, 'world') ? undefined : ListBrandingDropsItemConfigWorldFromJSON(json['world']),
  };
}

export function ListBrandingDropsItemConfigToJSON(value?: ListBrandingDropsItemConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'what': ListBrandingDropsItemConfigWhatToJSON(value.what),
    'where': ListBrandingDropsItemConfigWhereToJSON(value.where),
    'format': ListBrandingDropsItemConfigFormatToJSON(value.format),
    'access': ListBrandingDropsItemConfigAccessToJSON(value.access),
    'limits': ListBrandingDropsItemConfigLimitsToJSON(value.limits),
    'pricing': ListBrandingDropsItemConfigPricingToJSON(value.pricing),
    'schedule': ListBrandingDropsItemConfigScheduleToJSON(value.schedule),
    'promotion': ListBrandingDropsItemConfigPromotionToJSON(value.promotion),
    'fulfilment': ListBrandingDropsItemConfigFulfilmentToJSON(value.fulfilment),
    'after': ListBrandingDropsItemConfigAfterToJSON(value.after),
    'release': ListBrandingDropsItemConfigReleaseToJSON(value.release),
    'world': ListBrandingDropsItemConfigWorldToJSON(value.world),
  };
}

