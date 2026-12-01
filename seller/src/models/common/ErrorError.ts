import { exists, mapValues } from '../../runtime.ts';
export interface ErrorError {
  /**
   * Stable across versions — branch on this, not on the message.
   */
  code: string;
  /**
   * Human-readable. May change.
   */
  message: string;
  /**
   * Whether the same request can succeed if sent again. false: it gets the same answer until the body, the seller's setup or their plan changes. true: retry after Retry-After, or with backoff.
   */
  retryable?: boolean;
  /**
   * Where this error code is documented.
   */
  docsUrl?: string;
  /**
   * Optional structured context. Where the seller must act, `requirements` lists each step as { id, label, url } (url: the absolute link to the page that fixes it).
   */
  details?: any | null;
}

export function ErrorErrorFromJSON(json: any): ErrorError {
  return ErrorErrorFromJSONTyped(json, false);
}

export function ErrorErrorFromJSONTyped(json: any, ignoreDiscriminator: boolean): ErrorError {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'message': json['message'],
    'retryable': !exists(json, 'retryable') ? undefined : json['retryable'],
    'docsUrl': !exists(json, 'docsUrl') ? undefined : json['docsUrl'],
    'details': !exists(json, 'details') ? undefined : json['details'],
  };
}

export function ErrorErrorToJSON(value?: ErrorError | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'message': value.message,
    'retryable': value.retryable,
    'docsUrl': value.docsUrl,
    'details': value.details,
  };
}

