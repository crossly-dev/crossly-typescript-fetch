import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingDropResponseDataDropConfig {
  what: { [key: string]: any; };
  where: { [key: string]: any; };
  format: { [key: string]: any; };
  access: { [key: string]: any; };
  limits: { [key: string]: any; };
  pricing: { [key: string]: any; };
  schedule: { [key: string]: any; };
  promotion: { [key: string]: any; };
  fulfilment: { [key: string]: any; };
  after: { [key: string]: any; };
  /**
   * Drop everywhere: the other marketplaces it releases on (shared branding/drop-release.ts).
   */
  release: { [key: string]: any; };
  world?: { [key: string]: any; } | null;
}

export function CreateBrandingDropResponseDataDropConfigFromJSON(json: any): CreateBrandingDropResponseDataDropConfig {
  return CreateBrandingDropResponseDataDropConfigFromJSONTyped(json, false);
}

export function CreateBrandingDropResponseDataDropConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropResponseDataDropConfig {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'what': json['what'],
    'where': json['where'],
    'format': json['format'],
    'access': json['access'],
    'limits': json['limits'],
    'pricing': json['pricing'],
    'schedule': json['schedule'],
    'promotion': json['promotion'],
    'fulfilment': json['fulfilment'],
    'after': json['after'],
    'release': json['release'],
    'world': !exists(json, 'world') ? undefined : json['world'],
  };
}

export function CreateBrandingDropResponseDataDropConfigToJSON(value?: CreateBrandingDropResponseDataDropConfig | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'what': value.what,
    'where': value.where,
    'format': value.format,
    'access': value.access,
    'limits': value.limits,
    'pricing': value.pricing,
    'schedule': value.schedule,
    'promotion': value.promotion,
    'fulfilment': value.fulfilment,
    'after': value.after,
    'release': value.release,
    'world': value.world,
  };
}

