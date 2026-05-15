import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FrontPageComponent } from './components/front-page/front-page.component';
import { NesEraComponent } from './components/nes-era/nes-era.component';
import { SnesEraComponent } from './components/snes-era/snes-era.component';
import { PlaystationEraComponent } from './components/playstation-era/playstation-era.component';
import { Playstation2EraComponent } from './components/playstation2-era/playstation2-era.component';
import { FncffComponent } from './components/fncff/fncff.component';
import { FfxivComponent } from './components/ffxiv/ffxiv.component';
import { FfxviComponent } from './components/ffxvi/ffxvi.component';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { AboutComponent } from './components/about/about.component';

@NgModule({
  declarations: [
    AppComponent,
    FrontPageComponent,
    NesEraComponent,
    SnesEraComponent,
    PlaystationEraComponent,
    Playstation2EraComponent,
    FncffComponent,
    FfxivComponent,
    FfxviComponent,
    HeaderComponent,
    FooterComponent,
    AboutComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
