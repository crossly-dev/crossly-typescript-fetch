import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketGradeToVaultItemUnit {
  id: string;
  status: string;
  gradeKey?: string | null;
  bookKey?: string | null;
}

export function ListVaultMarketGradeToVaultItemUnitFromJSON(json: any): ListVaultMarketGradeToVaultItemUnit {
  return ListVaultMarketGradeToVaultItemUnitFromJSONTyped(json, false);
}

export function ListVaultMarketGradeToVaultItemUnitFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketGradeToVaultItemUnit {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'gradeKey': !exists(json, 'gradeKey') ? undefined : json['gradeKey'],
    'bookKey': !exists(json, 'bookKey') ? undefined : json['bookKey'],
  };
}

export function ListVaultMarketGradeToVaultItemUnitToJSON(value?: ListVaultMarketGradeToVaultItemUnit | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'gradeKey': value.gradeKey,
    'bookKey': value.bookKey,
  };
}

