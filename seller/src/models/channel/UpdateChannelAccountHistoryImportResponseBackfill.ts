import { exists, mapValues } from '../../runtime.ts';
export interface UpdateChannelAccountHistoryImportResponseBackfill {
  pendingAccounts: number;
  ledgerFired: boolean;
  listingsFired: boolean;
  messagesFired?: boolean | null;
}

export function UpdateChannelAccountHistoryImportResponseBackfillFromJSON(json: any): UpdateChannelAccountHistoryImportResponseBackfill {
  return UpdateChannelAccountHistoryImportResponseBackfillFromJSONTyped(json, false);
}

export function UpdateChannelAccountHistoryImportResponseBackfillFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateChannelAccountHistoryImportResponseBackfill {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pendingAccounts': json['pendingAccounts'],
    'ledgerFired': json['ledgerFired'],
    'listingsFired': json['listingsFired'],
    'messagesFired': !exists(json, 'messagesFired') ? undefined : json['messagesFired'],
  };
}

export function UpdateChannelAccountHistoryImportResponseBackfillToJSON(value?: UpdateChannelAccountHistoryImportResponseBackfill | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pendingAccounts': value.pendingAccounts,
    'ledgerFired': value.ledgerFired,
    'listingsFired': value.listingsFired,
    'messagesFired': value.messagesFired,
  };
}

