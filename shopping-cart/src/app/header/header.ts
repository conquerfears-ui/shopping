import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component } from "@angular/core";

@Component({
    selector:'app-header',
    templateUrl:'./header.html',
    styleUrls:['./header.scss'],
    standalone:true,
    changeDetection:ChangeDetectionStrategy.OnPush,
    imports:[CommonModule]
})
export class Header{
    leftHeaderItems = ['Home', 'About Us', 'Contact Us', 'Return & Refund Policy', 'Shipping Policy', `FAQ's`, 'Privacy Policy', 'Terms & Conditions']
}