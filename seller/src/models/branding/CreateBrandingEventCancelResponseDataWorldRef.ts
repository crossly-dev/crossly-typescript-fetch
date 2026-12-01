import { exists, mapValues } from '../../runtime.ts';
export interface CreateBrandingEventCancelResponseDataWorldRef {
  kind: string;
  id: string;
}

export function CreateBrandingEventCancelResponseDataWorldRefFromJSON(json: any): CreateBrandingEventCancelResponseDataWorldRef {
  return CreateBrandingEventCancelResponseDataWorldRefFromJSONTyped(json, false);
}

export function CreateBrandingEventCancelResponseDataWorldRefFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingEventCancelResponseDataWorldRef {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
  };
}

export function CreateBrandingEventCancelResponseDataWorldRefToJSON(value?: CreateBrandingEventCancelResponseDataWorldRef | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
  };
}

