/* nome|estilo|pele|cabelo|corteCabelo|roupa|detalhe|arma|relíquia|mecânica|8 cartas: Nome,custo,efeitos */
const RAW=`Dandara|Capoeira|2|#1b1210|0|#f1ead8|#d9372b|-|Cordão Vermelho|ginga|Armada,1,a6;Esquiva,1,b5;Meia-Lua,1,a5 v1;Aú,0,b3 d1;Queixada,2,a13;Martelo Cruzado,1,a4 x2;Rasteira,1,a6 w2;Roda Infinita,3,a7 x3 *
Rocco|Boxe|1|#3a2416|1|#2f55c4|#e8e8f0|g|Luvas Gastas|combo|Jab Seco,1,a5;Guarda Alta,1,b5;Direto,1,a8;Um-Dois,1,a4 x2;Gancho de Fígado,2,a12 w1;Pêndulo,0,b4;Chuva de Socos,2,a3 x6;Nocaute,3,a28
Niran|Muay Thai|2|#120c10|2|#c92a3a|#f0c04a|w|Faixas Sagradas|clinch|Chute Baixo,1,a6;Canela de Ferro,1,b6;Joelhada,1,a8;Cotovelo,0,a4;Clinch,1,b5 w1;Teep,1,a5 d1;Joelho Voador,2,a15;Oito Armas,3,a5 x8
Hana|Judô|0|#2a1a14|3|#eef0f4|#222233|-|Faixa Preta|alavanca|Pegada,1,a5;Base Firme,1,b7;Ippon,2,a14;Ukemi,1,b6 d1;Varrida,1,a6 w1;Quadril,2,a9 b9;Imobilização,1,b9 w2;Queda Suprema,3,a22 b12
Caio|Jiu-Jitsu|1|#1a1210|1|#2a3b8f|#f4f4f4|-|Kimono Azul|trava|Puxada,1,a4;Meia Guarda,1,b6;Triângulo,1,a5 w1;Raspagem,1,a6 b4;Chave de Braço,2,a7 x2;Passagem,0,a3 d1;Mata-Leão,2,a12 w2;Montada,3,a6 x4
Ayumi|Karatê|0|#16101a|4|#f7f7f2|#111111|-|Hachimaki|kime|Seiken,1,a6;Age-Uke,1,b5;Gyaku-Zuki,1,a9;Mae-Geri,2,a13;Kiai,0,s1;Shuto,1,a7 v1;Kata,1,b8 d1;Ikken,3,a30
Min-jun|Taekwondo|0|#201418|5|#e9eef8|#2560d0|-|Protetor Azul|giro|Ap Chagui,1,a5;Recuo,1,b5;Bandal,1,a7;Tornado,1,a4 x2;Machado,2,a11 v2;Salto Duplo,0,a3;Passo Lateral,0,b3 d1;Furacão 540,3,a12 x2
Lien|Louva-a-Deus|0|#0f0c12|2|#2f8f55|#d8f0a0|-|Garra de Jade|enxame|Pinça,1,a3 x2;Recolher,1,b5;Gancho Duplo,1,a4 x2;Tesoura,2,a5 x3;Picada,0,a2 x2;Casulo,1,b9;Foice Verde,2,a9 x2 v1;Mil Garras,3,a3 x9
Shen|Garça|0|#c9c9d4|3|#e8e4f4|#b03a5a|-|Pena Branca|calma|Bico,1,a6;Asa,1,b6;Voo Raso,1,a7 d1;Pose da Garça,1,b10;Penas Cortantes,1,a4 x2 *;Mergulho,2,a15;Ninho,2,b14 d1;Revoada,3,a18 *
Zeca|Punho Bêbado|1|#5a3a1e|1|#8a6a3a|#e0c890|c|Cabaça Cheia|cambaleio|Tropeção,1,a7;Cambalear,1,b6;Gole,0,h3 d1;Soluço,0,a4;Queda Falsa,1,a6 b6;Barril,2,a14;Ressaca,1,w2 v2;Última Dose,3,a10 x3
Kaito|Sumô|0|#0e0a0c|6|#c47a3a|#6a2a6a|-|Sal Ritual|peso|Tsuppari,1,a6;Shiko,1,b8;Yorikiri,2,a12 b6;Tapão,1,a9;Muralha Viva,2,b18;Sal no Ar,0,w1;Hatakikomi,1,a8 v1;Yokozuna,3,a20 b20
Elise|Esgrima|0|#d8b050|4|#dfe6ee|#8894a8|s|Florete de Prata|riposta|Estocada,1,a6;Parada,1,b7;Finta,0,v1 d1;Flecha,2,a14;Contra-Tempo,1,a5 b5;Terça,1,b9;Toque Triplo,1,a3 x3;Coupé,2,a10 v3
Renji|Kendo|0|#14101c|0|#1f2a55|#c8b070|s|Bainha Antiga|iai|Men,1,a7;Kamae,1,b6;Kote,1,a5 w1;Do,2,a12;Tsuki,1,a10;Zanshin,1,b8 d1;Kesa,2,a9 x2;Corte Único,3,a34
Brutus|Luta Livre|1|#c8401e|7|#7a2bb8|#ffd23a|m|Máscara Dourada|torcida|Clothesline,1,a7;Pose,1,b5;Provocar,0,b3 d1;Suplex,2,a13 w1;Aplauso,1,b7 s1;Cadeirada,1,a9;Voo da Corda,2,a16;Pilão,3,a26 v2
Margot|Savate|0|#7a2a18|3|#b8243c|#1c1c2a|-|Sapatilha Rubra|elegancia|Fouetté,1,a6;Garde,1,b5;Chassé,1,a8;Revers,2,a12 v1;Salut,1,b6 d1;Coup Bas,0,a3 w1;Pirueta,1,a4 x2;Grand Finale,3,a24 d2
Ari|Krav Maga|1|#2a1c14|1|#4a5a38|#1a1a1a|-|Placa Tática|reacao|Golpe de Palma,1,a6;Proteção,1,b6;Cabeçada,1,a8;Desarme,1,a4 w2;360,1,b9;Explosão,2,a11 b6;Varredura,1,a5 *;Neutralizar,3,a22 w3
Mei|Wing Chun|0|#181014|2|#d8d0c0|#3a3a52|-|Boneco de Madeira|cadeia|Soco em Cadeia,0,a3;Tan Sau,1,b6;Bong Sau,0,b3;Pak Sau,0,a2 d1;Linha Central,1,a8;Chi Sau,1,b5 d2;Punhos Trovão,1,a2 x5;Sil Lim Tao,2,s3 d2
Mestre Ou|Tai Chi|0|#e8e8ee|6|#f0ece0|#3a7a7a|-|Esfera Yin|refluxo|Empurrar,1,a5;Nuvens,1,b8;Chicote Simples,1,a7 b3;Pegar o Pardal,1,b9 w1;Raiz,2,b16;Galo Dourado,0,b4;Onda Mansa,2,a9 b9;Grande Vazio,3,b30
Kage|Ninjutsu|1|#10101a|7|#23233c|#8a1c2c|d|Fumaça Negra|sombra|Kunai,1,a6;Kawarimi,1,b5;Shuriken,0,a3;Cortina,1,b6 w1;Passo Oculto,0,d2;Lâmina Gêmea,1,a5 x2;Veneno Frio,1,p4;Mil Sombras,3,a4 x7 *
Ueda|Aikidô|0|#b8b8c4|0|#f0f0ea|#1a1a38|-|Hakama Negra|redirecionar|Atemi,1,a5;Irimi,1,b6;Tenkan,0,b4;Ikkyo,1,a6 w1;Kotegaeshi,1,a9;Roda de Braços,2,b12 d2;Shiho-Nage,2,a14 b4;Harmonia,2,w3 b10
Yuri|Sambo|0|#c8a050|1|#c03030|#1a1a1a|-|Jaqueta Vermelha|predador|Agarre,1,a6;Postura,1,b6;Gancho de Perna,1,a5 v2;Kimura,1,a9;Rolamento,0,b3 d1;Chave de Joelho,2,a10 v2;Urso,2,a15 b5;Medalha,3,a8 x3 v1
Tina|Kickboxing|1|#e0489a|3|#111118|#35e0d0|g|Cronômetro|folego|Low Kick,1,a6;Bloqueio,1,b5;Cruzado,1,a8;Sequência,2,a5 x3;Corda,0,e1;Superman,2,a14 d1;Canelada,1,a7 w1;Último Round,3,a9 x4
Nikos|Greco-Romana|1|#3a2a1a|1|#1f6fb0|#f0f0f0|-|Coroa de Louro|brecha|Cinturada,1,a7;Ponte,1,b7;Arremesso,2,a13;Gravata,1,a6 w1;Base Grega,2,b15;Souplesse,2,a11 v2;Pressão,0,a4;Titã,3,a27
Sora|Kyudô|0|#1a141c|4|#f4f0e8|#8a2a2a|b|Corda Tensa|mira|Disparo,1,a7;Passo,1,b5;Flecha Dupla,1,a4 x2;Puxar o Arco,0,d2;Flecha Pesada,2,a15;Vento,1,b7 d1;Chuva de Flechas,2,a5 x2 *;Flecha da Lua,3,a32
Dudu|Nunchaku|2|#15100c|2|#f0d020|#151515|n|Corrente Curta|paridade|Estalo,1,a5;Rodada,1,b5;Laço,0,a3;Figura Oito,1,a3 x3;Guarda Giratória,1,b8;Quebra-Queixo,2,a13 w1;Troca de Mão,0,d2;Tempestade de Aço,3,a4 x8
Iru|Bastão|2|#e0e0e0|0|#8a5a2a|#2aa060|p|Cajado Nodoso|varredura|Paulada,1,a6;Apoio,1,b6;Ponta,1,a9;Molinete,2,a8 *;Salto com Vara,1,b6 d1;Canela,0,a4 w1;Coluna,2,b14 a6;Terra Partida,3,a17 *
Yue|Leque de Guerra|0|#100a16|4|#d8467a|#f0d890|f|Leque Lacado|brisa|Golpe de Leque,1,a5;Abrir,1,b6;Sopro,0,d2;Pétalas,1,a3 x2 *;Dança,1,b5 d2;Lâmina Oculta,1,a9 v1;Vendaval,2,a8 * d2;Flor de Aço,3,a6 x4 d3
Vera|Chicote|1|#8a3a10|3|#3a2030|#c88a40|l|Couro Trançado|sangria|Chibatada,1,a5;Enrolar,1,b5;Estalo Duplo,1,a3 x2;Laçada,1,a4 w2;Cerca,2,b13;Corte Longo,2,a7 *;Puxão,0,a3 v1;Serpente de Couro,3,a5 x6
Bao|Pontos Vitais|0|#202028|6|#55407a|#e8c060|-|Agulhas de Prata|meridiano|Toque,1,a4;Desviar,1,b6;Ponto do Ombro,1,a5 w2;Ponto do Peito,1,a5 v2;Agulha,0,a3;Fluxo Vital,1,b7 h3;Cinco Pontos,2,a5 x5;Palma Final,3,a20 v3
Sari|Silat|2|#120e10|2|#14523a|#e0a030|k|Faixa de Serpente|peconha|Kris,1,a5;Postura Baixa,1,b6;Presa,1,a4 p3;Bote,2,a10 p4;Enroscar,1,b7 w1;Névoa Tóxica,1,p5 *;Cauda,0,a3 p1;Naja Real,3,a12 p10
Joon|Hapkidô|0|#3a2a40|5|#14141e|#d0303a|-|Cinto Circular|punir|Torção,1,a5 w1;Aparar,1,b6;Chute Gancho,1,a8;Projeção,2,a12 w2;Pulso,0,w1 d1;Círculo,1,b8;Contragolpe,1,a10;Dragão Girando,3,a8 x3 w2
Moara|Luta Marajoara|2|#1a0e0a|3|#9a6a40|#e8d8b0|-|Barro Sagrado|lama|Encontrão,1,a7;Pé na Lama,1,b7;Cabeçada de Búfalo,2,a14;Agarrão,1,a6 b4;Maré,2,b14 d1;Respingo,0,w1;Derrubada,2,a10 v2;Pororoca,3,a21 *
Aruã|Huka-Huka|2|#0c0806|1|#b03a1a|#181010|-|Pintura de Urucum|duelo|Investida,1,a7;Agachar,1,b6;Toque na Perna,0,a4;Levantar,2,a13;Rugido,1,s1 b4;Cerco,1,b8 w1;Bote da Onça,2,a8 x2;Grande Disputa,3,a25
Meera|Kalaripayattu|2|#100a08|4|#e07820|#a01830|s|Lamparina de Óleo|limiar|Espada Curva,1,a6;Escudo,1,b7;Leão,1,a8;Elefante,2,b14 a5;Serpente,1,a5 p2;Cavalo,0,d1 b3;Urumi,2,a7 x2 *;Tigre Ferido,3,a12 x2
Kyaw|Lethwei|1|#201008|1|#1a7a4a|#f0e0c0|w|Corda de Cânhamo|sangue|Testada,1,a7;Cobrir,1,b7;Nono Membro,2,a14;Canela Crua,1,a8;Curar Cortes,1,h6;Fúria,0,s1;Salto de Crânio,2,a18;Sem Luvas,3,a11 x3
Nilo Vaz|Jeet Kune Do|0|#0a0808|5|#4a7a8a|#181818|-|Faixa Cinza|interceptar|Direto Curto,1,a6;Fluir,1,b5;Chute de Parada,1,a5 w1;Soco de Uma Polegada,1,a10;Água,0,d1 b3;Rajada,2,a4 x4;Passo e Golpe,0,a4;Sem Forma,3,a9 x3 d2
Bia B.|Breaking|1|#30c0e0|7|#e04820|#f8f8f8|-|Boombox|variedade|Top Rock,1,a5;Freeze,1,b7;Six Step,0,b3 d1;Windmill,2,a7 *;Headspin,2,a4 x4;Toprock Duplo,0,a3;Flare,1,a8;Power Move,3,a10 x3 *
Irmã Luz|Punho do Sopro|1|#d8d8d8|6|#e8a030|#a03818|-|Contas de Oração|chi|Palma,1,a5;Respirar,1,b6;Silêncio,0,b3;Sino,1,a6 w1;Lótus,1,b7 d1;Punho Calmo,1,a9;Iluminar,2,h8 b10;Mil Palmas,3,a3 x10
Maximus|Gladiador|1|#8a5a20|2|#b02a20|#c8a848|s|Elmo da Arena|arena|Gládio,1,a6;Escudo Grande,1,b7;Rede,1,w2 v1;Tridente,2,a5 x3;Rugido da Plateia,1,s2;Avanço,1,a6 b6;Golpe de Areia,0,a3 w1;Ave César,3,a24 *
Tonho|Maculelê|2|#140e0a|5|#e0b848|#2a6a3a|k|Grimas de Biriba|compasso|Grima,1,a6;Gingado,1,b6;Batida Dupla,1,a4 x2;Roda de Facão,2,a9 *;Atabaque,0,d1 b3;Salto do Canavial,1,a9;Canto,1,b7 s1;Festa de Santo Amaro,3,a9 x3 *`.split('\n');
const HEROES=RAW.map((l,id)=>{const p=l.split('|');const[n,style,skin,hair,cut,gi,trim,wp,rel,mk]=p;return{id,n,style,skin:+skin,hair,cut:+cut,gi,trim,wp,rel,mk,hp:['peso','refluxo'].includes(mk)?82:72,
 cards:p[10].split(';').map((c,j)=>{const[cn,cost,e]=c.split(',');const all=e.includes('*'),f={};e.split(' ').forEach(t=>{if(t!='*')f[t[0]]=+t.slice(1)});return{k:id*8+j,h:id,n:cn,c:+cost,f,all,r:j<5?0:j<7?1:2}})}});
const CARDS=HEROES.flatMap(h=>h.cards);
