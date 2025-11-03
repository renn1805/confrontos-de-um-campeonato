// ? é um modulo do node que permite o uso de I/O (input/output).
import { clear } from "console";
import readline from "readline";

//? cria um objeto que tem metodos e eventos nescessarios para usar o modulo.
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

// ? um função que vai ser chamada para cada pergunta sobre os times, ela carrega um parametro que é a pergunta (que é o texto que vai ser perguntado) sendo do tipo string, e esse parametro é do tipo Promise<string> que retorna uma promise que quando é aceita faz a pergunta no terminal e a resposta vai ser oque a função vai retornar.
function perguntarTimes(pergunta: string): Promise<string> {
    return new Promise((resolve) => {
        rl.question(pergunta, (resposta) => resolve(resposta))
    })
}

// ? cria um função assincrona que vai perguntar um por um os 8 times
async function perguntas() {

    // ? esse array contem os valores retornas da função "perguntarTimes". cada uma das posições do array fazem um requisição da função "perguntarTimes" e essa requisição é continua até ser respondido, assim simulando uma função sincrona.
    let times = [
        await perguntarTimes("qual o primeiro time? "),
        await perguntarTimes("qual o segundo time? "),
        await perguntarTimes("qual o terceiro time? "),
        await perguntarTimes("qual o quarto time? ")
    ]
    let confrontos: string[] = []
    times.forEach(time => {

        for (let i = 0; i < times.length; i++) {

            if (time !== times[i]) {

                if (confrontos.length == 0) {

                    confrontos.push(`${time} X ${times[i]}`)

                } else {

                    confrontos.map(e => {
                        if (e != `${times[i]} X ${time}`) {
                            confrontos.push(`${time} X ${times[i]}`)
                        }
                    })

                }

            }
        }

    })

    console.log(confrontos)
    rl.close()
}

// ? chama a função das perguntas
perguntas()
