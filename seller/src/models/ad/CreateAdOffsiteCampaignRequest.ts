import { exists, mapValues } from '../../runtime.ts';
export interface CreateAdOffsiteCampaignRequest {
  network: CreateAdOffsiteCampaignRequestNetworkEnum;
  category: string;
  title: string;
  priceCents: number;
  landingUrl: string;
  dailyBudgetCents: number;
  listingId?: string | null;
  condition?: string;
  imageUrl?: string;
}

export enum CreateAdOffsiteCampaignRequestNetworkEnum {
  Google = 'google',
  Tiktok = 'tiktok',
  Reddit = 'reddit',
  Meta = 'meta',
  Pinterest = 'pinterest'
}

export function CreateAdOffsiteCampaignRequestFromJSON(json: any): CreateAdOffsiteCampaignRequest {
  return CreateAdOffsiteCampaignRequestFromJSONTyped(json, false);
}

export function CreateAdOffsiteCampaignRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAdOffsiteCampaignRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'network': json['network'],
    'category': json['category'],
    'title': json['title'],
    'priceCents': json['priceCents'],
    'landingUrl': json['landingUrl'],
    'dailyBudgetCents': json['dailyBudgetCents'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'condition': !exists(json, 'condition') ? undefined : json['condition'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function CreateAdOffsiteCampaignRequestToJSON(value?: CreateAdOffsiteCampaignRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'network': value.network,
    'category': value.category,
    'title': value.title,
    'priceCents': value.priceCents,
    'landingUrl': value.landingUrl,
    'dailyBudgetCents': value.dailyBudgetCents,
    'listingId': value.listingId,
    'condition': value.condition,
    'imageUrl': value.imageUrl,
  };
}

