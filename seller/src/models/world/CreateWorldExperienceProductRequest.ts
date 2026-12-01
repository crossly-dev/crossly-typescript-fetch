import { exists, mapValues } from '../../runtime.ts';
export interface CreateWorldExperienceProductRequest {
  kind: CreateWorldExperienceProductRequestKindEnum;
  name: string;
  priceCents: number;
  description?: string;
  iconUrl?: string | null;
  regionalPrices?: { [key: string]: any; };
  placeId?: string;
  paidRandom?: boolean;
  dropTableId?: string;
  hourlyLimit?: number;
  active?: boolean;
  tradeable?: boolean;
}

export enum CreateWorldExperienceProductRequestKindEnum {
  Product = 'product',
  Pass = 'pass',
  Subscription = 'subscription',
  PrivateServer = 'private_server',
  PaidAccess = 'paid_access'
}

export function CreateWorldExperienceProductRequestFromJSON(json: any): CreateWorldExperienceProductRequest {
  return CreateWorldExperienceProductRequestFromJSONTyped(json, false);
}

export function CreateWorldExperienceProductRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceProductRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'name': json['name'],
    'priceCents': json['priceCents'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'iconUrl': !exists(json, 'iconUrl') ? undefined : json['iconUrl'],
    'regionalPrices': !exists(json, 'regionalPrices') ? undefined : json['regionalPrices'],
    'placeId': !exists(json, 'placeId') ? undefined : json['placeId'],
    'paidRandom': !exists(json, 'paidRandom') ? undefined : json['paidRandom'],
    'dropTableId': !exists(json, 'dropTableId') ? undefined : json['dropTableId'],
    'hourlyLimit': !exists(json, 'hourlyLimit') ? undefined : json['hourlyLimit'],
    'active': !exists(json, 'active') ? undefined : json['active'],
    'tradeable': !exists(json, 'tradeable') ? undefined : json['tradeable'],
  };
}

export function CreateWorldExperienceProductRequestToJSON(value?: CreateWorldExperienceProductRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'name': value.name,
    'priceCents': value.priceCents,
    'description': value.description,
    'iconUrl': value.iconUrl,
    'regionalPrices': value.regionalPrices,
    'placeId': value.placeId,
    'paidRandom': value.paidRandom,
    'dropTableId': value.dropTableId,
    'hourlyLimit': value.hourlyLimit,
    'active': value.active,
    'tradeable': value.tradeable,
  };
}

