import { ChangeDetectionStrategy, Component } from "@angular/core";
import { Header } from "../header/header";

@Component({
    selector:'app-collections',
    templateUrl:'./collections.html',
    standalone:true,
    changeDetection:ChangeDetectionStrategy.OnPush,
    imports:[Header]
})
export class Collections{}