import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldConventionFullRequestSellerLimits {
  maxSellers?: number | null;
  perSellerBooths?: number;
  /**
   * Market category slugs exhibitors must sell in; empty = any.
   */
  categories?: Array<string>;
}

export function CreateWorldConventionFullRequestSellerLimitsFromJSON(json: any): CreateWorldConventionFullRequestSellerLimits {
  return CreateWorldConventionFullRequestSellerLimitsFromJSONTyped(json, false);
}

export function CreateWorldConventionFullRequestSellerLimitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldConventionFullRequestSellerLimits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'maxSellers': !exists(json, 'maxSellers') ? undefined : json['maxSellers'],
    'perSellerBooths': !exists(json, 'perSellerBooths') ? undefined : json['perSellerBooths'],
    'categories': !exists(json, 'categories') ? undefined : json['categories'],
  };
}

export function CreateWorldConventionFullRequestSellerLimitsToJSON(value?: CreateWorldConventionFullRequestSellerLimits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'maxSellers': value.maxSellers,
    'perSellerBooths': value.perSellerBooths,
    'categories': value.categories,
  };
}

