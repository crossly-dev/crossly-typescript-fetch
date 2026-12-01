import { exists } from '../../runtime.ts';
import { CreateVaultMarketPaperMissionMarkCheckResponseMission, CreateVaultMarketPaperMissionMarkCheckResponseMissionFromJSON, CreateVaultMarketPaperMissionMarkCheckResponseMissionToJSON } from './CreateVaultMarketPaperMissionMarkCheckResponseMission.ts';
import { CreateVaultMarketPaperMissionMarkCheckResponseNext, CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSON, CreateVaultMarketPaperMissionMarkCheckResponseNextToJSON } from './CreateVaultMarketPaperMissionMarkCheckResponseNext.ts';
export interface CreateVaultMarketPaperMissionMarkCheckResponse {
	bookKey: string;
	answer: CreateVaultMarketPaperMissionMarkCheckResponseAnswerEnum;
	correct: boolean;
	quality: CreateVaultMarketPaperMissionMarkCheckResponseQualityEnum;
	mission: CreateVaultMarketPaperMissionMarkCheckResponseMission;
	next?: CreateVaultMarketPaperMissionMarkCheckResponseNext | null;
}
export enum CreateVaultMarketPaperMissionMarkCheckResponseAnswerEnum {
	C = 'C',
	A = 'A',
	B = 'B'
}/**
*/
export enum CreateVaultMarketPaperMissionMarkCheckResponseQualityEnum {
	C = 'C',
	A = 'A',
	B = 'B'
}
export function CreateVaultMarketPaperMissionMarkCheckResponseFromJSON(json: any): CreateVaultMarketPaperMissionMarkCheckResponse {
	return CreateVaultMarketPaperMissionMarkCheckResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPaperMissionMarkCheckResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPaperMissionMarkCheckResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'answer': json['answer'],
		'correct': json['correct'],
		'quality': json['quality'],
		'mission': CreateVaultMarketPaperMissionMarkCheckResponseMissionFromJSON(json['mission']),
		'next': !exists(json, 'next') ? undefined : CreateVaultMarketPaperMissionMarkCheckResponseNextFromJSON(json['next']),
	};
}
export function CreateVaultMarketPaperMissionMarkCheckResponseToJSON(value?: CreateVaultMarketPaperMissionMarkCheckResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'answer': value.answer,
		'correct': value.correct,
		'quality': value.quality,
		'mission': CreateVaultMarketPaperMissionMarkCheckResponseMissionToJSON(value.mission),
		'next': CreateVaultMarketPaperMissionMarkCheckResponseNextToJSON(value.next),
	};
}
