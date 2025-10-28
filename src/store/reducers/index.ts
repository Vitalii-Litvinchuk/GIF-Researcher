import { combineReducers } from "redux";
import gifReducer, { properties as gifProperties } from "../../reducer";

export const rootReducer = combineReducers({
    [gifProperties.name]: gifReducer
});

export type RootState = ReturnType<typeof rootReducer>;