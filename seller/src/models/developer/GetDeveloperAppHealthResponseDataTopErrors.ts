import { exists, mapValues } from '../../runtime.ts';
export interface GetDeveloperAppHealthResponseDataTopErrors {
  code: string;
  httpStatus: number;
  count7d: number;
  count24h: number;
  lastSeenAt: string;
  /**
   * The route template of the latest occurrence, e.g. `POST /api/v1/inventory`.
   */
  sampleRoute: string;
  latestMessage?: string | null;
  /**
   * yours: verbatim, from your own requests. shared: a redacted template several sellers got. null: hidden.
   */
  messageSource?: GetDeveloperAppHealthResponseDataTopErrorsMessageSourceEnum;
  /**
   * Distinct installs (sellers) that hit it in 7 days. A count, never who.
   */
  affectedInstalls: number;
  /**
   * What to do about it, from the status.
   */
  advice: string;
}

export enum GetDeveloperAppHealthResponseDataTopErrorsMessageSourceEnum {
  Shared = 'shared',
  Yours = 'yours'
}

export function GetDeveloperAppHealthResponseDataTopErrorsFromJSON(json: any): GetDeveloperAppHealthResponseDataTopErrors {
  return GetDeveloperAppHealthResponseDataTopErrorsFromJSONTyped(json, false);
}

export function GetDeveloperAppHealthResponseDataTopErrorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetDeveloperAppHealthResponseDataTopErrors {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'httpStatus': json['httpStatus'],
    'count7d': json['count7d'],
    'count24h': json['count24h'],
    'lastSeenAt': json['lastSeenAt'],
    'sampleRoute': json['sampleRoute'],
    'latestMessage': !exists(json, 'latestMessage') ? undefined : json['latestMessage'],
    'messageSource': !exists(json, 'messageSource') ? undefined : json['messageSource'],
    'affectedInstalls': json['affectedInstalls'],
    'advice': json['advice'],
  };
}

export function GetDeveloperAppHealthResponseDataTopErrorsToJSON(value?: GetDeveloperAppHealthResponseDataTopErrors | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'httpStatus': value.httpStatus,
    'count7d': value.count7d,
    'count24h': value.count24h,
    'lastSeenAt': value.lastSeenAt,
    'sampleRoute': value.sampleRoute,
    'latestMessage': value.latestMessage,
    'messageSource': value.messageSource,
    'affectedInstalls': value.affectedInstalls,
    'advice': value.advice,
  };
}

