import { Categoria } from "./categoria.model";
import { Usuario } from "./usuario.model";

export interface Lancamento {
  id: number;
  descricao: string;
  valor: string;
  data_lancamento: Date;
  observacao: string;
  categoria_id: Categoria['id'];
  usuario_id: Usuario['id'];
}
// Isso faz com que essa categoria abaixo omita o id que será definido no backend
export type LancamentoInput = Omit<Lancamento, 'id'>;
