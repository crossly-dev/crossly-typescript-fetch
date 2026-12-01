import { exists, mapValues } from '../../runtime.ts';
export interface ListBrandingDropsItemConfigWhatNftTwin {
  launchId: string;
}

export function ListBrandingDropsItemConfigWhatNftTwinFromJSON(json: any): ListBrandingDropsItemConfigWhatNftTwin {
  return ListBrandingDropsItemConfigWhatNftTwinFromJSONTyped(json, false);
}

export function ListBrandingDropsItemConfigWhatNftTwinFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBrandingDropsItemConfigWhatNftTwin {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'launchId': json['launchId'],
  };
}

export function ListBrandingDropsItemConfigWhatNftTwinToJSON(value?: ListBrandingDropsItemConfigWhatNftTwin | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'launchId': value.launchId,
  };
}

