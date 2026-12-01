import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldStudioClassResponseDataOneOf1Classes {
  name: string;
  _super?: string | null;
  _abstract: boolean;
  service: boolean;
  ownProps: Array<string>;
}

export function GetWorldStudioClassResponseDataOneOf1ClassesFromJSON(json: any): GetWorldStudioClassResponseDataOneOf1Classes {
  return GetWorldStudioClassResponseDataOneOf1ClassesFromJSONTyped(json, false);
}

export function GetWorldStudioClassResponseDataOneOf1ClassesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStudioClassResponseDataOneOf1Classes {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    '_super': !exists(json, 'super') ? undefined : json['super'],
    '_abstract': json['abstract'],
    'service': json['service'],
    'ownProps': json['ownProps'],
  };
}

export function GetWorldStudioClassResponseDataOneOf1ClassesToJSON(value?: GetWorldStudioClassResponseDataOneOf1Classes | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'super': value._super,
    'abstract': value._abstract,
    'service': value.service,
    'ownProps': value.ownProps,
  };
}

