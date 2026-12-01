#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/3b0a9593ec181cb89244fd565be0f34ec4255f07321861ce5ecb43c37e8d20c9/contract';
import startContract from '../../snapshots/3b0a9593ec181cb89244fd565be0f34ec4255f07321861ce5ecb43c37e8d20c9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/99481e9c09f694c184d287fd7163c7f1567d085b12e77f6f7ca812fc800473c9/contract';
import endContract from '../../snapshots/99481e9c09f694c184d287fd7163c7f1567d085b12e77f6f7ca812fc800473c9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Task',
        column: 'userId',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'Task',
        index: 'Task_userId_idx_a489d58a',
        columns: ['userId'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
