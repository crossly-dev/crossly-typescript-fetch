export enum GetAiRoutingResponseImageSupportedProvidersItem {
  Openai = 'openai',
  Google = 'google',
  Xai = 'xai',
  Together = 'together'
}

export function GetAiRoutingResponseImageSupportedProvidersItemFromJSON(json: any): GetAiRoutingResponseImageSupportedProvidersItem {
  return GetAiRoutingResponseImageSupportedProvidersItemFromJSONTyped(json, false);
}

export function GetAiRoutingResponseImageSupportedProvidersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiRoutingResponseImageSupportedProvidersItem {
  return json as GetAiRoutingResponseImageSupportedProvidersItem;
}

export function GetAiRoutingResponseImageSupportedProvidersItemToJSON(value?: GetAiRoutingResponseImageSupportedProvidersItem | null): any {
  return value as any;
}

