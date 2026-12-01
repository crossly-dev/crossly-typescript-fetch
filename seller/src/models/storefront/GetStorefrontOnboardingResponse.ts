import { exists, mapValues } from '../../runtime.ts';
import {
  GetStorefrontOnboardingResponseRequirements,
  GetStorefrontOnboardingResponseRequirementsFromJSON,
  GetStorefrontOnboardingResponseRequirementsFromJSONTyped,
  GetStorefrontOnboardingResponseRequirementsToJSON,
} from './GetStorefrontOnboardingResponseRequirements.ts';
import {
  GetStorefrontOnboardingResponseSteps,
  GetStorefrontOnboardingResponseStepsFromJSON,
  GetStorefrontOnboardingResponseStepsFromJSONTyped,
  GetStorefrontOnboardingResponseStepsToJSON,
} from './GetStorefrontOnboardingResponseSteps.ts';
import {
  GetStorefrontOnboardingResponseStorefront,
  GetStorefrontOnboardingResponseStorefrontFromJSON,
  GetStorefrontOnboardingResponseStorefrontFromJSONTyped,
  GetStorefrontOnboardingResponseStorefrontToJSON,
} from './GetStorefrontOnboardingResponseStorefront.ts';

export interface GetStorefrontOnboardingResponse {
  hasStore: boolean;
  storefront?: GetStorefrontOnboardingResponseStorefront | null;
  /**
   * The name/slug a skip (or "+ New store") would use right now.
   */
  suggestedName: string;
  suggestedSlug: string;
  /**
   * True when the current (or suggested) name is a generated one.
   */
  nameAuto: boolean;
  steps: Array<GetStorefrontOnboardingResponseSteps>;
  requirements: GetStorefrontOnboardingResponseRequirements;
  payoutsReady: boolean;
  liveListingCount: number;
  /**
   * `/shop/s/<slug>` once the store is public (live + ≥1 live listing), else null.
   */
  publicPath?: string | null;
}

export function GetStorefrontOnboardingResponseFromJSON(json: any): GetStorefrontOnboardingResponse {
  return GetStorefrontOnboardingResponseFromJSONTyped(json, false);
}

export function GetStorefrontOnboardingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontOnboardingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'hasStore': json['hasStore'],
    'storefront': !exists(json, 'storefront') ? undefined : GetStorefrontOnboardingResponseStorefrontFromJSON(json['storefront']),
    'suggestedName': json['suggestedName'],
    'suggestedSlug': json['suggestedSlug'],
    'nameAuto': json['nameAuto'],
    'steps': ((json['steps'] as Array<any>).map(GetStorefrontOnboardingResponseStepsFromJSON)),
    'requirements': GetStorefrontOnboardingResponseRequirementsFromJSON(json['requirements']),
    'payoutsReady': json['payoutsReady'],
    'liveListingCount': json['liveListingCount'],
    'publicPath': !exists(json, 'publicPath') ? undefined : json['publicPath'],
  };
}

export function GetStorefrontOnboardingResponseToJSON(value?: GetStorefrontOnboardingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'hasStore': value.hasStore,
    'storefront': GetStorefrontOnboardingResponseStorefrontToJSON(value.storefront),
    'suggestedName': value.suggestedName,
    'suggestedSlug': value.suggestedSlug,
    'nameAuto': value.nameAuto,
    'steps': ((value.steps as Array<any>).map(GetStorefrontOnboardingResponseStepsToJSON)),
    'requirements': GetStorefrontOnboardingResponseRequirementsToJSON(value.requirements),
    'payoutsReady': value.payoutsReady,
    'liveListingCount': value.liveListingCount,
    'publicPath': value.publicPath,
  };
}

