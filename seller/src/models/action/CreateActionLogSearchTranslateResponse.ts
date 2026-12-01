import { exists, mapValues } from '../../runtime.ts';
export interface CreateActionLogSearchTranslateResponse {
  /**
   * The search for the list filter `q`; null when none parsed.
   */
  q: string | null;
  /**
   * What the search does, in one or two sentences.
   */
  explanation: string;
  /**
   * Every guess that was made.
   */
  assumptions: Array<string>;
  /**
   * Why there is no `q`, when there is none.
   */
  error: string | null;
}

export function CreateActionLogSearchTranslateResponseFromJSON(json: any): CreateActionLogSearchTranslateResponse {
  return CreateActionLogSearchTranslateResponseFromJSONTyped(json, false);
}

export function CreateActionLogSearchTranslateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateActionLogSearchTranslateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'q': json['q'],
    'explanation': json['explanation'],
    'assumptions': json['assumptions'],
    'error': json['error'],
  };
}

export function CreateActionLogSearchTranslateResponseToJSON(value?: CreateActionLogSearchTranslateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'q': value.q,
    'explanation': value.explanation,
    'assumptions': value.assumptions,
    'error': value.error,
  };
}

