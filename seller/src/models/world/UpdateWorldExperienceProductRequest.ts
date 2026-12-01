import { exists, mapValues } from '../../runtime.ts';
export interface UpdateWorldExperienceProductRequest {
  kind?: UpdateWorldExperienceProductRequestKindEnum;
  name?: string;
  description?: string;
  iconUrl?: string | null;
  priceCents?: number;
  regionalPrices?: { [key: string]: any; };
  placeId?: string;
  paidRandom?: boolean;
  hourlyLimit?: number;
  active?: boolean;
  tradeable?: boolean;
  dropTableId?: string;
}

export enum UpdateWorldExperienceProductRequestKindEnum {
  Product = 'product',
  Pass = 'pass',
  Subscription = 'subscription',
  PrivateServer = 'private_server',
  PaidAccess = 'paid_access'
}

export function UpdateWorldExperienceProductRequestFromJSON(json: any): UpdateWorldExperienceProductRequest {
  return UpdateWorldExperienceProductRequestFromJSONTyped(json, false);
}

export function UpdateWorldExperienceProductRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceProductRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': !exists(json, 'kind') ? undefined : json['kind'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'regionalPrices': !exists(json, 'regionalPrices') ? undefined : json['regionalPrices'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'paidRandom': !exists(json, 'paidRandom') ? undefined : json['paidRandom'],
    'hourlyLimit': !exists(json, 'hourlyLimit') ? undefined : json['hourlyLimit'],
    'active': !exists(json, 'active') ? undefined : json['active'],
    'tradeable': !exists(json, 'tradeable') ? undefined : json['tradeable'],
    'dropTableId': !exists(json, 'dropTableId') ? undefined : json['dropTableId'],
  };
}

export function UpdateWorldExperienceProductRequestToJSON(value?: UpdateWorldExperienceProductRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'name': value.name,
    'description': value.description,
    'iconUrl': value.iconUrl,
    'priceCents': value.priceCents,
    'regionalPrices': value.regionalPrices,
    'placeId': value.placeId,
    'paidRandom': value.paidRandom,
    'hourlyLimit': value.hourlyLimit,
    'active': value.active,
    'tradeable': value.tradeable,
    'dropTableId': value.dropTableId,
  };
}

