import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBrandingDropPublishResponseDataConfigAccess,
  CreateBrandingDropPublishResponseDataConfigAccessFromJSON,
  CreateBrandingDropPublishResponseDataConfigAccessFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigAccessToJSON,
} from './CreateBrandingDropPublishResponseDataConfigAccess.ts';
import {
  CreateBrandingDropPublishResponseDataConfigFormat,
  CreateBrandingDropPublishResponseDataConfigFormatFromJSON,
  CreateBrandingDropPublishResponseDataConfigFormatFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigFormatToJSON,
} from './CreateBrandingDropPublishResponseDataConfigFormat.ts';
import {
  CreateBrandingDropPublishResponseDataConfigFulfilment,
  CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSON,
  CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigFulfilmentToJSON,
} from './CreateBrandingDropPublishResponseDataConfigFulfilment.ts';
import {
  CreateBrandingDropPublishResponseDataConfigLimits,
  CreateBrandingDropPublishResponseDataConfigLimitsFromJSON,
  CreateBrandingDropPublishResponseDataConfigLimitsFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigLimitsToJSON,
} from './CreateBrandingDropPublishResponseDataConfigLimits.ts';
import {
  CreateBrandingDropPublishResponseDataConfigPromotion,
  CreateBrandingDropPublishResponseDataConfigPromotionFromJSON,
  CreateBrandingDropPublishResponseDataConfigPromotionFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigPromotionToJSON,
} from './CreateBrandingDropPublishResponseDataConfigPromotion.ts';
import {
  CreateBrandingDropPublishResponseDataConfigWhat,
  CreateBrandingDropPublishResponseDataConfigWhatFromJSON,
  CreateBrandingDropPublishResponseDataConfigWhatFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigWhatToJSON,
} from './CreateBrandingDropPublishResponseDataConfigWhat.ts';
import {
  CreateBrandingDropPublishResponseDataConfigWorld,
  CreateBrandingDropPublishResponseDataConfigWorldFromJSON,
  CreateBrandingDropPublishResponseDataConfigWorldFromJSONTyped,
  CreateBrandingDropPublishResponseDataConfigWorldToJSON,
} from './CreateBrandingDropPublishResponseDataConfigWorld.ts';
import {
  ListBrandingDropsItemConfigAfter,
  ListBrandingDropsItemConfigAfterFromJSON,
  ListBrandingDropsItemConfigAfterFromJSONTyped,
  ListBrandingDropsItemConfigAfterToJSON,
} from './ListBrandingDropsItemConfigAfter.ts';
import {
  ListBrandingDropsItemConfigPricing,
  ListBrandingDropsItemConfigPricingFromJSON,
  ListBrandingDropsItemConfigPricingFromJSONTyped,
  ListBrandingDropsItemConfigPricingToJSON,
} from './ListBrandingDropsItemConfigPricing.ts';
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
  ListBrandingDropsItemConfigWhere,
  ListBrandingDropsItemConfigWhereFromJSON,
  ListBrandingDropsItemConfigWhereFromJSONTyped,
  ListBrandingDropsItemConfigWhereToJSON,
} from './ListBrandingDropsItemConfigWhere.ts';

export interface CreateBrandingDropPublishResponseDataConfig {
  what: CreateBrandingDropPublishResponseDataConfigWhat;
  where: ListBrandingDropsItemConfigWhere;
  format: CreateBrandingDropPublishResponseDataConfigFormat;
  access: CreateBrandingDropPublishResponseDataConfigAccess;
  limits: CreateBrandingDropPublishResponseDataConfigLimits;
  pricing: ListBrandingDropsItemConfigPricing;
  schedule: ListBrandingDropsItemConfigSchedule;
  promotion: CreateBrandingDropPublishResponseDataConfigPromotion;
  fulfilment: CreateBrandingDropPublishResponseDataConfigFulfilment;
  after: ListBrandingDropsItemConfigAfter;
  release: ListBrandingDropsItemConfigRelease;
  world?: CreateBrandingDropPublishResponseDataConfigWorld | null;
}

export function CreateBrandingDropPublishResponseDataConfigFromJSON(json: any): CreateBrandingDropPublishResponseDataConfig {
  return CreateBrandingDropPublishResponseDataConfigFromJSONTyped(json, false);
}

export function CreateBrandingDropPublishResponseDataConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropPublishResponseDataConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'what': CreateBrandingDropPublishResponseDataConfigWhatFromJSON(json['what']),
    'where': ListBrandingDropsItemConfigWhereFromJSON(json['where']),
    'format': CreateBrandingDropPublishResponseDataConfigFormatFromJSON(json['format']),
    'access': CreateBrandingDropPublishResponseDataConfigAccessFromJSON(json['access']),
    'limits': CreateBrandingDropPublishResponseDataConfigLimitsFromJSON(json['limits']),
    'pricing': ListBrandingDropsItemConfigPricingFromJSON(json['pricing']),
    'schedule': ListBrandingDropsItemConfigScheduleFromJSON(json['schedule']),
    'promotion': CreateBrandingDropPublishResponseDataConfigPromotionFromJSON(json['promotion']),
    'fulfilment': CreateBrandingDropPublishResponseDataConfigFulfilmentFromJSON(json['fulfilment']),
    'after': ListBrandingDropsItemConfigAfterFromJSON(json['after']),
    'release': ListBrandingDropsItemConfigReleaseFromJSON(json['release']),
    'world': !exists(json, 'world') ? undefined : CreateBrandingDropPublishResponseDataConfigWorldFromJSON(json['world']),
  };
}

export function CreateBrandingDropPublishResponseDataConfigToJSON(value?: CreateBrandingDropPublishResponseDataConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'what': CreateBrandingDropPublishResponseDataConfigWhatToJSON(value.what),
    'where': ListBrandingDropsItemConfigWhereToJSON(value.where),
    'format': CreateBrandingDropPublishResponseDataConfigFormatToJSON(value.format),
    'access': CreateBrandingDropPublishResponseDataConfigAccessToJSON(value.access),
    'limits': CreateBrandingDropPublishResponseDataConfigLimitsToJSON(value.limits),
    'pricing': ListBrandingDropsItemConfigPricingToJSON(value.pricing),
    'schedule': ListBrandingDropsItemConfigScheduleToJSON(value.schedule),
    'promotion': CreateBrandingDropPublishResponseDataConfigPromotionToJSON(value.promotion),
    'fulfilment': CreateBrandingDropPublishResponseDataConfigFulfilmentToJSON(value.fulfilment),
    'after': ListBrandingDropsItemConfigAfterToJSON(value.after),
    'release': ListBrandingDropsItemConfigReleaseToJSON(value.release),
    'world': CreateBrandingDropPublishResponseDataConfigWorldToJSON(value.world),
  };
}

