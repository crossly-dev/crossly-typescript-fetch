import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventStartingPointPreviewResponseDataChanges {
  key: string;
  title: string;
  from: string;
  to: string;
  overwritesEdit: boolean;
}

export function CreateDetectedEventStartingPointPreviewResponseDataChangesFromJSON(json: any): CreateDetectedEventStartingPointPreviewResponseDataChanges {
  return CreateDetectedEventStartingPointPreviewResponseDataChangesFromJSONTyped(json, false);
}

export function CreateDetectedEventStartingPointPreviewResponseDataChangesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventStartingPointPreviewResponseDataChanges {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'key': json['key'],
    'title': json['title'],
    'from': json['from'],
    'to': json['to'],
    'overwritesEdit': json['overwritesEdit'],
  };
}

export function CreateDetectedEventStartingPointPreviewResponseDataChangesToJSON(value?: CreateDetectedEventStartingPointPreviewResponseDataChanges | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'key': value.key,
    'title': value.title,
    'from': value.from,
    'to': value.to,
    'overwritesEdit': value.overwritesEdit,
  };
}

