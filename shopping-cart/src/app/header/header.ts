import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    selector:'app-header',
    templateUrl:'./header.html',
    standalone:true,
    changeDetection:ChangeDetectionStrategy.OnPush
})
export class Header{}