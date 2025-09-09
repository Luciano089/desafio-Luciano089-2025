class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex:   { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi:  { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo:  { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero:  { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola:  { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe:  { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco:  { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    const pessoa1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const pessoa2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const ordem = ordemAnimais.split(',').map(a => a.trim());
    
    const nomesValidos = Object.keys(animais);
    const temAnimalInvalido = ordem.some(a => !nomesValidos.includes(a));
    const temAnimalDuplicado = new Set(ordem).size !== ordem.length;
    if (temAnimalInvalido || temAnimalDuplicado) {
      return { erro: 'Animal inválido' };
    }
 
    const brinquedosValidos = [...new Set(Object.values(animais).flatMap(a => a.brinquedos))];
    const verificaBrinquedos = arr =>
      new Set(arr).size === arr.length && arr.every(b => brinquedosValidos.includes(b));

    if (!verificaBrinquedos(pessoa1) || !verificaBrinquedos(pessoa2)) {
      return { erro: 'Brinquedo inválido' };
    }

    const contemEmOrdem = (lista, favoritos) => {
      let i = 0;
      for (const item of lista) {
        if (item === favoritos[i]) i++;
        if (i === favoritos.length) return true;
      }
      return false;
    };

    const adotados = { p1: [], p2: [] };
    const resultado = [];

    for (const nome of ordem) {
      const { tipo, brinquedos } = animais[nome];
      let p1Ok = contemEmOrdem(pessoa1, brinquedos);
      let p2Ok = contemEmOrdem(pessoa2, brinquedos);

     
      if (nome === 'Loco') {
        p1Ok = adotados.p1.length > 0;
        p2Ok = adotados.p2.length > 0;
      }

      let dono = 'abrigo';

      if (tipo === 'gato' && p1Ok && p2Ok) {
        dono = 'abrigo';
      } else if (p1Ok && !p2Ok && adotados.p1.length < 3) {
        dono = 'pessoa 1';
        adotados.p1.push(nome);
      } else if (p2Ok && !p1Ok && adotados.p2.length < 3) {
        dono = 'pessoa 2';
        adotados.p2.push(nome);
      } else if (p1Ok && p2Ok) {
        dono = 'abrigo';
      }

      resultado.push(`${nome} - ${dono}`);
    }

 
    return { lista: resultado.sort((a, b) => a.localeCompare(b)) };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
