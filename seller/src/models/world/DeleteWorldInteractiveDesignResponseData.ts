import { exists, mapValues } from '../../runtime.ts';
export interface DeleteWorldInteractiveDesignResponseData {
  deleted: boolean;
  archived: boolean;
  cancelledVersions: number;
  delisted: boolean;
}

export function DeleteWorldInteractiveDesignResponseDataFromJSON(json: any): DeleteWorldInteractiveDesignResponseData {
  return DeleteWorldInteractiveDesignResponseDataFromJSONTyped(json, false);
}

export function DeleteWorldInteractiveDesignResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldInteractiveDesignResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'deleted': json['deleted'],
    'archived': json['archived'],
    'cancelledVersions': json['cancelledVersions'],
    'delisted': json['delisted'],
  };
}

export function DeleteWorldInteractiveDesignResponseDataToJSON(value?: DeleteWorldInteractiveDesignResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'deleted': value.deleted,
    'archived': value.archived,
    'cancelledVersions': value.cancelledVersions,
    'delisted': value.delisted,
  };
}

