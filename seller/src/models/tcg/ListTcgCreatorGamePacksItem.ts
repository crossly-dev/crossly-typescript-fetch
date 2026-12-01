import { exists, mapValues } from '../../runtime.ts';
export interface ListTcgCreatorGamePacksItem {
  packId: string;
  acquiredAt: Date;
}

export function ListTcgCreatorGamePacksItemFromJSON(json: any): ListTcgCreatorGamePacksItem {
  return ListTcgCreatorGamePacksItemFromJSONTyped(json, false);
}

export function ListTcgCreatorGamePacksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorGamePacksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'packId': json['packId'],
    'acquiredAt': (new Date(json['acquiredAt'])),
  };
}

export function ListTcgCreatorGamePacksItemToJSON(value?: ListTcgCreatorGamePacksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'packId': value.packId,
    'acquiredAt': (value.acquiredAt.toISOString()),
  };
}

