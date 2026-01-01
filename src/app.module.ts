import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { PrismaModule } from './prisma/prisma.module';
// import { ProjectModule } from './modules/project/project.module';
// import { ContentModule } from './modules/content/content.module';
// import { TranslationModule } from './modules/translation/translation.module';
// import { DocumentModule } from './modules/document/document.module';
// import { ImageModule } from './modules/image/image.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    PrismaModule,
    // ProjectModule,
    // ContentModule,
    // TranslationModule,
    // DocumentModule,
    // ImageModule,
  ],
})
export class AppModule {}
