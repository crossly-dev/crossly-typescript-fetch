import { exists, mapValues } from '../../runtime.ts';
export interface GetStorefrontConsignmentConsignorStatementResponseDataConsignor {
  id: string;
  name: string;
  email?: string | null;
}

export function GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSON(json: any): GetStorefrontConsignmentConsignorStatementResponseDataConsignor {
  return GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSONTyped(json, false);
}

export function GetStorefrontConsignmentConsignorStatementResponseDataConsignorFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontConsignmentConsignorStatementResponseDataConsignor {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'email': !exists(json, 'email') ? undefined : json['email'],
  };
}

export function GetStorefrontConsignmentConsignorStatementResponseDataConsignorToJSON(value?: GetStorefrontConsignmentConsignorStatementResponseDataConsignor | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'email': value.email,
  };
}

