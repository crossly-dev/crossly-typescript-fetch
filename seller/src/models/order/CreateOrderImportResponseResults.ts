import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderImportResponseResults {
  platform: string;
  ok: boolean;
  reason?: CreateOrderImportResponseResultsReasonEnum;
  /**
   * Cookie track: number of account slots kicked off. API track: always 1.
   */
  accountsStarted?: number | null;
}

export enum CreateOrderImportResponseResultsReasonEnum {
  NotConnected = 'not_connected',
  UnknownPlatform = 'unknown_platform',
  UnsupportedPlatform = 'unsupported_platform'
}

export function CreateOrderImportResponseResultsFromJSON(json: any): CreateOrderImportResponseResults {
  return CreateOrderImportResponseResultsFromJSONTyped(json, false);
}

export function CreateOrderImportResponseResultsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderImportResponseResults {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'ok': json['ok'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
    'accountsStarted': !exists(json, 'accountsStarted') ? undefined : json['accountsStarted'],
  };
}

export function CreateOrderImportResponseResultsToJSON(value?: CreateOrderImportResponseResults | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'ok': value.ok,
    'reason': value.reason,
    'accountsStarted': value.accountsStarted,
  };
}

