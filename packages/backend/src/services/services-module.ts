/**********************************************************************
 * Copyright (C) 2025 Red Hat, Inc.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *
 * SPDX-License-Identifier: Apache-2.0
 ***********************************************************************/

import { ContainerModule } from 'inversify';
import { SyftService } from '/@/services/syft-service';
import { GrypeService } from '/@/services/grype-service';
import { StartupService } from '/@/inject/symbol';
import { ApiService } from '/@/services/api-service';
import { ImageCheckerProvider } from '/@/services/image-checker-provider';
import { CacheService } from '/@/services/cache-service';

const servicesModule = new ContainerModule(options => {
  options.bind<SyftService>(SyftService).toSelf().inSingletonScope();
  options.bind<GrypeService>(GrypeService).toSelf().inSingletonScope();
  options.bind<ApiService>(ApiService).toSelf().inSingletonScope();
  options.bind<ImageCheckerProvider>(ImageCheckerProvider).toSelf().inSingletonScope();
  options.bind<CacheService>(CacheService).toSelf().inSingletonScope();

  // mark it as a startup service
  options.bind(StartupService).toService(GrypeService);
  options.bind(StartupService).toService(SyftService);
  options.bind(StartupService).toService(ImageCheckerProvider);
});

export { servicesModule };
