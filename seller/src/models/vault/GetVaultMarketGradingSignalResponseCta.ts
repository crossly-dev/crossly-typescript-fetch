import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketGradingSignalResponseCta {
  action: string;
  label: string;
  href: string;
  graderSlug: string;
  runId?: string | null;
}

export function GetVaultMarketGradingSignalResponseCtaFromJSON(json: any): GetVaultMarketGradingSignalResponseCta {
  return GetVaultMarketGradingSignalResponseCtaFromJSONTyped(json, false);
}

export function GetVaultMarketGradingSignalResponseCtaFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingSignalResponseCta {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'action': json['action'],
    'label': json['label'],
    'href': json['href'],
    'graderSlug': json['graderSlug'],
    'runId': !exists(json, 'runId') ? undefined : json['runId'],
  };
}

export function GetVaultMarketGradingSignalResponseCtaToJSON(value?: GetVaultMarketGradingSignalResponseCta | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'action': value.action,
    'label': value.label,
    'href': value.href,
    'graderSlug': value.graderSlug,
    'runId': value.runId,
  };
}

