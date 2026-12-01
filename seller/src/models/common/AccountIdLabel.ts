import { exists, mapValues } from '../../runtime.ts';
export interface AccountIdLabel {
  accountId: string;
  label: string;
}

export function AccountIdLabelFromJSON(json: any): AccountIdLabel {
  return AccountIdLabelFromJSONTyped(json, false);
}

export function AccountIdLabelFromJSONTyped(json: any, ignoreDiscriminator: boolean): AccountIdLabel {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'accountId': json['accountId'],
    'label': json['label'],
  };
}

export function AccountIdLabelToJSON(value?: AccountIdLabel | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'accountId': value.accountId,
    'label': value.label,
  };
}

