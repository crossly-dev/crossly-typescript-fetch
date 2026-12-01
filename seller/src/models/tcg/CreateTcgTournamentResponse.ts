import { CreateTcgTournamentResponseData, CreateTcgTournamentResponseDataFromJSON, CreateTcgTournamentResponseDataToJSON } from './CreateTcgTournamentResponseData.ts';
export interface CreateTcgTournamentResponse {
	data: CreateTcgTournamentResponseData;
}
export function CreateTcgTournamentResponseFromJSON(json: any): CreateTcgTournamentResponse {
	return CreateTcgTournamentResponseFromJSONTyped(json, false);
}
export function CreateTcgTournamentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgTournamentResponse {
	if (json == null) return json;
	return {
		'data': CreateTcgTournamentResponseDataFromJSON(json['data']),
	};
}
export function CreateTcgTournamentResponseToJSON(value?: CreateTcgTournamentResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateTcgTournamentResponseDataToJSON(value.data),
	};
}
