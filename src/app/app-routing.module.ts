import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FrontPageComponent } from './components/front-page/front-page.component';
import { NesEraComponent } from './components/nes-era/nes-era.component';
import { SnesEraComponent } from './components/snes-era/snes-era.component';
import { PlaystationEraComponent } from './components/playstation-era/playstation-era.component';
import { Playstation2EraComponent } from './components/playstation2-era/playstation2-era.component';
import { FncffComponent } from './components/fncff/fncff.component';
import { FfxivComponent } from './components/ffxiv/ffxiv.component';
import { FfxviComponent } from './components/ffxvi/ffxvi.component';
import { AboutComponent } from './components/about/about.component';

const routes: Routes = [
{ path: 'home',
  component: FrontPageComponent },
{ path: 'nes-era',
  component: NesEraComponent },
{ path: 'snes-era',
  component: SnesEraComponent },
{ path: 'playstation-era',
  component: PlaystationEraComponent },
{ path: 'playstation2-era',
  component: Playstation2EraComponent },
{ path: 'fncff',
  component: FncffComponent },
{ path: 'ffxiv',
  component: FfxivComponent },
{ path: 'ffxvi',
  component: FfxviComponent },
{ path: 'about',
  component: AboutComponent },
{ path: '',
  component: FrontPageComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
