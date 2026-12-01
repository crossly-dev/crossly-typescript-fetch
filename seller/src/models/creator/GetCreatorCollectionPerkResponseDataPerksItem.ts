import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionPerkResponseDataPerksItem {
  type: string;
  percent?: number;
  note?: string | null;
  hours?: number;
  creationRef?: string;
  /**
   * The item's name as the creator picked it (shown to holders).
   */
  name?: string;
  tierId?: string;
  /**
   * The tier's name when it was picked (shown to holders).
   */
  tierName?: string;
}

export function GetCreatorCollectionPerkResponseDataPerksItemFromJSON(json: any): GetCreatorCollectionPerkResponseDataPerksItem {
  return GetCreatorCollectionPerkResponseDataPerksItemFromJSONTyped(json, false);
}

export function GetCreatorCollectionPerkResponseDataPerksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionPerkResponseDataPerksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'percent': !exists(json, 'percent') ? undefined : json['percent'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'hours': !exists(json, 'hours') ? undefined : json['hours'],
    'creationRef': !exists(json, 'creationRef') ? undefined : json['creationRef'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'tierId': !exists(json, 'tierId') ? undefined : json['tierId'],
    'tierName': !exists(json, 'tierName') ? undefined : json['tierName'],
  };
}

export function GetCreatorCollectionPerkResponseDataPerksItemToJSON(value?: GetCreatorCollectionPerkResponseDataPerksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'percent': value.percent,
    'note': value.note,
    'hours': value.hours,
    'creationRef': value.creationRef,
    'name': value.name,
    'tierId': value.tierId,
    'tierName': value.tierName,
  };
}

