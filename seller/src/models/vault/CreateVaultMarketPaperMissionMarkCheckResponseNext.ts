import { exists, mapValues } from '../../runtime.ts';
export interface CreateVaultMarketPaperMissionMarkCheckResponseNext {
  bookKey: string;
  name?: string | null;
  label?: string | null;
  imageUrl?: string | null;
}

export function CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSON(json: any): CreateVaultMarketPaperMissionMarkCheckResponseNext {
  return CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSONTyped(json, false);
}

export function CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperMissionMarkCheckResponseNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
  };
}

export function CreateVaultMarketPaperMissionMarkCheckResponseNextToJSON(value?: CreateVaultMarketPaperMissionMarkCheckResponseNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'name': value.name,
    'label': value.label,
    'imageUrl': value.imageUrl,
  };
}

